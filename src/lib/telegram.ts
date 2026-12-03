import { wedding } from "@/config/wedding";

const TELEGRAM_PLACEHOLDERS = [
  "your-telegram-bot-token",
  "your-chat-id",
  "123456789:ABC",
];

function isValidTelegramValue(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !TELEGRAM_PLACEHOLDERS.some((marker) => trimmed.includes(marker));
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getTashkentTimestamp(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: wedding.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function isTelegramConfigured(): boolean {
  return (
    isValidTelegramValue(process.env.TELEGRAM_BOT_TOKEN) &&
    isValidTelegramValue(process.env.TELEGRAM_CHAT_ID)
  );
}

export interface RsvpNotificationPayload {
  name: string;
  attending: boolean;
  guests: number;
  note: string;
  photo?: File | null;
}

export async function sendRsvpTelegramNotification(
  payload: RsvpNotificationPayload
): Promise<{ sent: boolean; error?: string }> {
  if (!isTelegramConfigured()) {
    return { sent: false, error: "Telegram bot sozlanmagan." };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN!.trim();
  const chatIds = process.env.TELEGRAM_CHAT_ID!
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (chatIds.length === 0) {
    return { sent: false, error: "TELEGRAM_CHAT_ID bo‘sh." };
  }

  const coupleName = `${escapeHtml(wedding.couple.groom)} &amp; ${escapeHtml(
    wedding.couple.bride
  )}`;
  const statusLine = payload.attending
    ? "✅ <b>Holat:</b> Albatta, keladi"
    : "❌ <b>Holat:</b> Afsuski, kela olmaydi";

  const lines = [
    `💍 <b>Yangi RSVP javobi</b> — ${coupleName}`,
    "",
    `👤 <b>Mehmon:</b> ${escapeHtml(payload.name)}`,
    statusLine,
  ];

  if (payload.attending) {
    lines.push(`👥 <b>Mehmonlar soni:</b> ${payload.guests} kishi`);
  }

  if (payload.note) {
    lines.push(`💬 <b>Izoh:</b> ${escapeHtml(payload.note)}`);
  }

  if (payload.photo) {
    lines.push("🎁 <b>Ilova:</b> To‘yona / tabrik rasmi yuborildi");
  }

  lines.push(`🕒 <b>Vaqt:</b> ${getTashkentTimestamp()} (Toshkent)`);

  const text = lines.join("\n");

  try {
    let photoBuffer: ArrayBuffer | null = null;
    let photoType = "image/jpeg";
    let photoName = "photo.jpg";

    if (payload.photo) {
      photoBuffer = await payload.photo.arrayBuffer();
      photoType = payload.photo.type || "image/jpeg";
      photoName = payload.photo.name || "photo.jpg";
    }

    const results = await Promise.all(
      chatIds.map(async (chatId) => {
        if (photoBuffer) {
          const form = new FormData();
          form.append("chat_id", chatId);
          form.append(
            "photo",
            new Blob([photoBuffer], { type: photoType }),
            photoName
          );
          form.append("caption", text.slice(0, 1024));
          form.append("parse_mode", "HTML");

          const res = await fetch(
            `https://api.telegram.org/bot${token}/sendPhoto`,
            {
              method: "POST",
              body: form,
              signal: AbortSignal.timeout(15000),
            }
          );

          if (!res.ok) {
            const detail = await res.text().catch(() => "");
            return { ok: false, detail: `HTTP ${res.status} ${detail}`.trim() };
          }
          return { ok: true, detail: "" };
        }

        const res = await fetch(
          `https://api.telegram.org/bot${token}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text,
              parse_mode: "HTML",
              disable_web_page_preview: true,
            }),
            signal: AbortSignal.timeout(8000),
          }
        );

        if (!res.ok) {
          const detail = await res.text().catch(() => "");
          return { ok: false, detail: `HTTP ${res.status} ${detail}`.trim() };
        }
        return { ok: true, detail: "" };
      })
    );

    const failed = results.find((r) => !r.ok);
    if (failed) {
      return { sent: false, error: failed.detail || "Telegram API xatosi." };
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Telegram so‘rov xatosi.",
    };
  }
}
