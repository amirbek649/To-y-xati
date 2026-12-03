import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import {
  isTelegramConfigured,
  sendRsvpTelegramNotification,
} from "@/lib/telegram";

const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // 4 MB

interface ParsedRsvpInput {
  name?: unknown;
  attending?: unknown;
  guests?: unknown;
  note?: unknown;
  website?: unknown;
  photo: File | null;
}

// Oddiy in-memory rate limit (bitta IP uchun 10 daqiqada maksimal 12 ta so'rov)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 12;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) rateBuckets.delete(key);
    }
  }

  const current = rateBuckets.get(clientKey);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (current.count >= RATE_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isValidImageFile(file: File): boolean {
  if (file.type.startsWith("image/")) return true;
  return /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name);
}

async function parseRequestBody(req: Request): Promise<ParsedRsvpInput> {
  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    const formData = await req.formData();
    const rawPhoto = formData.get("photo");
    const photo =
      rawPhoto instanceof File && rawPhoto.size > 0 ? rawPhoto : null;
    const rawAttending = formData.get("attending");
    const attending =
      rawAttending === "true"
        ? true
        : rawAttending === "false"
          ? false
          : undefined;

    return {
      name: formData.get("name"),
      attending,
      guests: formData.get("guests"),
      note: formData.get("note"),
      website: formData.get("website"),
      photo,
    };
  }

  const json = (await req.json()) as Record<string, unknown>;
  return {
    name: json.name,
    attending: json.attending,
    guests: json.guests,
    note: json.note,
    website: json.website,
    photo: null,
  };
}

export async function POST(req: Request) {
  const supabase = getSupabaseAdmin();
  const telegramReady = isTelegramConfigured();

  if (!supabase && !telegramReady) {
    return NextResponse.json(
      {
        error:
          "RSVP xizmati hali sozlanmagan. .env.local fayliga Supabase (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) yoki Telegram Bot (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID) kalitlarini kiriting.",
      },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      { error: "Juda ko‘p urinish. Iltimos, birozdan so‘ng qayta urinib ko‘ring." },
      { status: 429 }
    );
  }

  let body: ParsedRsvpInput;
  try {
    body = await parseRequestBody(req);
  } catch {
    return NextResponse.json(
      { error: "So‘rov formati noto‘g‘ri." },
      { status: 400 }
    );
  }

  // Honeypot to'ldirilgan bo'lsa (bot), sokin muvaffaqiyat qaytariladi
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const rawName = typeof body.name === "string" ? body.name : "";
  const name = rawName.trim().replace(/\s+/g, " ");
  if (name.length < 3 || name.length > 100) {
    return NextResponse.json(
      { error: "Ism va familiyani to‘liq kiriting (3 dan 100 belgigacha)." },
      { status: 400 }
    );
  }

  if (typeof body.attending !== "boolean") {
    return NextResponse.json(
      { error: "Kelish-kelmaslik holatini tanlang." },
      { status: 400 }
    );
  }

  if (body.photo) {
    if (!isValidImageFile(body.photo)) {
      return NextResponse.json(
        { error: "Faqat rasm faylini (JPG, PNG, WEBP) yuklash mumkin." },
        { status: 400 }
      );
    }
    if (body.photo.size > MAX_PHOTO_BYTES) {
      return NextResponse.json(
        { error: "Rasm hajmi 4 MB dan oshmasligi kerak." },
        { status: 400 }
      );
    }
  }

  const attending = body.attending;
  const parsedGuests = Math.trunc(Number(body.guests));
  const guests = attending
    ? Math.min(10, Math.max(1, Number.isFinite(parsedGuests) ? parsedGuests : 1))
    : 0;

  const rawNote = typeof body.note === "string" ? body.note.trim() : "";
  const note = rawNote.slice(0, 300);

  if (supabase) {
    const guestKey = name.toLowerCase();
    const { error } = await supabase.from("rsvps").upsert(
      {
        guest_key: guestKey,
        name,
        attending,
        guests,
        note: note || null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "guest_key" }
    );

    if (error) {
      console.error("Supabase RSVP upsert error:", error.message);
      return NextResponse.json(
        { error: "Ma’lumotni saqlashda xatolik yuz berdi. Keyinroq urinib ko‘ring." },
        { status: 500 }
      );
    }
  }

  if (telegramReady) {
    const tgResult = await sendRsvpTelegramNotification({
      name,
      attending,
      guests,
      note,
      photo: body.photo,
    });

    if (!tgResult.sent) {
      console.error("Telegram RSVP notification error:", tgResult.error);
      if (!supabase) {
        return NextResponse.json(
          { error: "Xabarni Telegramga yuborishda xatolik yuz berdi. Keyinroq urinib ko‘ring." },
          { status: 502 }
        );
      }
    }
  }

  return NextResponse.json({ ok: true });
}
