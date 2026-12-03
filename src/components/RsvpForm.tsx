"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  CreditCard,
  Gift,
  ImagePlus,
  Info,
  Loader2,
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { formatCardNumber, wedding } from "@/config/wedding";
import { FloralDivider } from "./FloralOrnament";
import RsvpSuccessAnimation from "./RsvpSuccessAnimation";

const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // 4 MB

interface RsvpFormProps {
  isConfigured: boolean;
}

export default function RsvpForm({ isConfigured }: RsvpFormProps) {
  const [attending, setAttending] = useState(true);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [cardCopied, setCardCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  function handleSelectPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    setError("");
    const file = e.target.files?.[0];
    if (!file) return;

    if (
      !file.type.startsWith("image/") &&
      !/\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name)
    ) {
      setError("Iltimos, faqat rasm faylini (JPG, PNG, WEBP) tanlang.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      setError("Rasm hajmi 4 MB dan oshmasligi kerak.");
      e.target.value = "";
      return;
    }

    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }

    setPhoto(file);
    setPhotoPreviewUrl(URL.createObjectURL(file));
  }

  function handleRemovePhoto() {
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhoto(null);
    setPhotoPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleCopyCard() {
    const rawCard = wedding.gift.cardNumber.replace(/\s+/g, "");
    if (!rawCard) return;

    try {
      await navigator.clipboard.writeText(rawCard);
      setCardCopied(true);
      setTimeout(() => setCardCopied(false), 2200);
    } catch {
      // Telegram ichidagi ayrim brauzerlar uchun zaxira nusxalash usuli
      const ta = document.createElement("textarea");
      ta.value = rawCard;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCardCopied(true);
        setTimeout(() => setCardCopied(false), 2200);
      } catch {
        // E'tiborsiz qoldiriladi
      } finally {
        document.body.removeChild(ta);
      }
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim().replace(/\s+/g, " ");
    if (trimmedName.length < 3) {
      setError("Iltimos, ism va familiyangizni to‘liq kiriting (kamida 3 ta harf).");
      return;
    }
    if (trimmedName.length > 100) {
      setError("Ism va familiya 100 ta belgidan oshmasligi kerak.");
      return;
    }

    setStatus("loading");
    try {
      const formData = new FormData();
      formData.append("name", trimmedName);
      formData.append("attending", String(attending));
      formData.append("guests", String(attending ? guests : 0));
      formData.append("note", note.trim());
      formData.append("website", honeypot);
      if (photo) {
        formData.append("photo", photo);
      }

      const response = await fetch("/api/rsvp", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        throw new Error(payload.error || "Ma’lumotni saqlashda xatolik yuz berdi.");
      }

      setStatus("done");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Tarmoq xatoligi yuz berdi. Iltimos, qayta urinib ko‘ring."
      );
      setStatus("idle");
    }
  }

  const formattedCard = formatCardNumber(wedding.gift.cardNumber);

  return (
    <div className="luxury-card w-full space-y-5 p-6 text-center sm:p-8">
      <div className="space-y-2">
        <h2 className="font-serif text-3xl font-semibold text-gold-dark sm:text-4xl">
          {wedding.texts.rsvpTitle}
        </h2>
        <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-ink">
          {wedding.texts.rsvpSubtitle}
        </p>
      </div>

      <FloralDivider />

      {!isConfigured && (
        <div
          role="note"
          className="rounded-2xl border border-gold/40 bg-champagne/45 p-4 text-left text-xs leading-relaxed text-ink"
        >
          <div className="mb-1 flex items-center gap-1.5 font-semibold text-gold-dark">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>RSVP qabul qilish hali ulanmagan</span>
          </div>
          <p className="text-muted-ink">
            Taklifnoma sahifasi to‘liq ishlaydi. Mehmon javoblarini qabul
            qilish uchun <code className="rounded bg-ivory px-1 py-0.5">.env.local</code>{" "}
            fayliga Supabase (<code className="rounded bg-ivory px-1 py-0.5">SUPABASE_URL</code>,{" "}
            <code className="rounded bg-ivory px-1 py-0.5">SUPABASE_SERVICE_ROLE_KEY</code>)
            va/yoki Telegram Bot (<code className="rounded bg-ivory px-1 py-0.5">TELEGRAM_BOT_TOKEN</code>,{" "}
            <code className="rounded bg-ivory px-1 py-0.5">TELEGRAM_CHAT_ID</code>)
            kalitlarini kiriting (batafsil <code className="rounded bg-ivory px-1 py-0.5">README.md</code> da).
          </p>
        </div>
      )}

      {status === "done" ? (
        <div
          role="status"
          className="space-y-4 rounded-2xl border border-gold/30 bg-champagne/25 px-5 py-7"
        >
          <RsvpSuccessAnimation />
          <p className="font-serif text-2xl leading-snug text-gold-dark">
            {attending ? wedding.texts.thanksYes : wedding.texts.thanksNo}
          </p>
          <p className="text-xs text-muted-ink">
            {name.trim()} •{" "}
            {attending
              ? `${guests} kishi sifatida tasdiqlandi`
              : "Kela olmaslik holati belgilandi"}
            {photo ? " • Rasm ilova qilindi" : ""}
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="btn-outline !px-5 !py-2 text-xs"
          >
            Javobni o‘zgartirish
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
          {/* Botlar uchun yashirin maydon */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            role="radiogroup"
            aria-label="Kelish-kelmaslik holati"
          >
            <button
              type="button"
              role="radio"
              aria-checked={attending}
              onClick={() => setAttending(true)}
              className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                attending
                  ? "border-gold bg-gold text-white shadow-card"
                  : "border-gold/30 bg-ivory text-ink hover:border-gold/60"
              }`}
            >
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Albatta, kelaman</span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={!attending}
              onClick={() => setAttending(false)}
              className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                !attending
                  ? "border-gold-dark bg-ink text-ivory shadow-card"
                  : "border-gold/30 bg-ivory text-ink hover:border-gold/60"
              }`}
            >
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Afsuski, kela olmayman</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-medium uppercase tracking-wider text-muted-ink"
            >
              Ism va familiyangiz
            </label>
            <input
              id="rsvp-name"
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masalan: Jasur Karimov"
              className="w-full rounded-2xl border border-gold/35 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
          </div>

          {attending && (
            <div className="space-y-1.5">
              <label
                htmlFor="rsvp-guests"
                className="block text-xs font-medium uppercase tracking-wider text-muted-ink"
              >
                Necha kishi kelasiz?
              </label>
              <div className="flex items-center justify-between rounded-2xl border border-gold/35 bg-ivory px-3 py-2">
                <button
                  type="button"
                  aria-label="Mehmonlar sonini kamaytirish"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  disabled={guests <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/30 text-gold-dark transition hover:bg-champagne/40 disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  id="rsvp-guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={10}
                  value={guests}
                  onChange={(e) => {
                    const next = Math.trunc(Number(e.target.value) || 1);
                    setGuests(Math.min(10, Math.max(1, next)));
                  }}
                  className="w-16 bg-transparent text-center font-serif text-2xl font-semibold text-ink outline-none"
                />
                <button
                  type="button"
                  aria-label="Mehmonlar sonini oshirish"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  disabled={guests >= 10}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/30 text-gold-dark transition hover:bg-champagne/40 disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="rsvp-note"
              className="block text-xs font-medium uppercase tracking-wider text-muted-ink"
            >
              Tilak yoki izoh (ixtiyoriy)
            </label>
            <textarea
              id="rsvp-note"
              name="note"
              rows={3}
              maxLength={300}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Samimiy tilaklaringiz yoki qo‘shimcha ma’lumot..."
              className="w-full resize-none rounded-2xl border border-gold/35 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
          </div>

          {/* To'yona karta raqami va ixtiyoriy rasm yuklash */}
          {wedding.gift.enabled && (
            <div className="space-y-3 rounded-2xl border border-gold/30 bg-gradient-to-br from-champagne/35 via-ivory to-champagne/25 p-4">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-ivory text-gold-dark">
                  <Gift className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {wedding.gift.title}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-ink">
                    {wedding.gift.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 rounded-xl border border-gold/30 bg-ivory/90 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <CreditCard
                    className="h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-champagne/70 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-gold-dark">
                        {wedding.gift.cardLabel}
                      </span>
                      {wedding.gift.cardHolder && (
                        <span className="text-[11px] text-muted-ink">
                          {wedding.gift.cardHolder}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-sm font-semibold tracking-wider text-ink tabular-nums sm:text-base">
                      {formattedCard}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCard}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/45 bg-champagne/35 px-3.5 py-2 text-xs font-medium text-gold-dark transition hover:border-gold hover:bg-champagne/60 active:scale-95"
                >
                  {cardCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Nusxalandi</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Nusxalash</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rsvp-photo"
                  className="block text-[11px] font-medium uppercase tracking-wider text-muted-ink"
                >
                  Chek yoki tabrik rasmi (ixtiyoriy)
                </label>

                <input
                  ref={fileInputRef}
                  id="rsvp-photo"
                  name="photo"
                  type="file"
                  accept="image/*"
                  onChange={handleSelectPhoto}
                  className="sr-only"
                />

                {!photo ? (
                  <label
                    htmlFor="rsvp-photo"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-gold/45 bg-ivory/70 px-3 py-3 text-xs font-medium text-gold-dark transition hover:border-gold hover:bg-ivory"
                  >
                    <ImagePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Rasm tanlash (4 MB gacha)</span>
                  </label>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-gold/35 bg-ivory px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      {photoPreviewUrl && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={photoPreviewUrl}
                          alt="Yuklangan rasm ko‘rinishi"
                          className="h-11 w-11 shrink-0 rounded-lg border border-gold/25 object-cover"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-ink">
                          {photo.name}
                        </p>
                        <p className="text-[11px] text-muted-ink">
                          {(photo.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      aria-label="Tanlangan rasmni olib tashlash"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gold/25 text-muted-ink transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-primary w-full py-3.5"
          >
            {status === "loading" && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            <span>{status === "loading" ? "Yuborilmoqda..." : "Tasdiqlash"}</span>
          </button>
        </form>
      )}
    </div>
  );
}
