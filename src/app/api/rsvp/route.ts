import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import {
  isTelegramConfigured,
  sendRsvpTelegramNotification,
} from "@/lib/telegram";

interface RsvpRequestBody {
  name?: unknown;
  attending?: unknown;
  guests?: unknown;
  note?: unknown;
  website?: unknown;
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

  let body: RsvpRequestBody;
  try {
    body = (await req.json()) as RsvpRequestBody;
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
    });

    if (!tgResult.sent) {
      console.error("Telegram RSVP notification error:", tgResult.error);
      // Agar Supabase ham ulanmagan bo'lsa, xatolik qaytariladi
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
