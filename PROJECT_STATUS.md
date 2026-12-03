# Loyiha holati (PROJECT_STATUS)

Oxirgi yangilanish: 2026-12-03

## Loyiha maqsadi
O‘zbekistonning zamonaviy to‘y taklifnomalari uslubida yaratilgan, Telegram orqali havola sifatida ulashiladigan, mobil qurilmalarga mos (mobile-first) interaktiv elektron to‘y taklifnomasi web-sayti.

## Arxitektura va tuzilma
- `src/config/wedding.ts` — barcha to‘y ma’lumotlari, matnlar, dizayn ranglari, xarita va media sozlamalari uchun yagona markaz.
- `src/lib/date.ts` — `Asia/Tashkent` vaqt zonasi bo‘yicha deterministik o‘zbekcha sana, hafta kuni, vaqt va taymer hisoblash yordamchilari.
- `src/lib/supabase.ts` — server-only Supabase mijozi va konfiguratsiya tekshiruvi.
- `src/lib/telegram.ts` — RSVP javoblarini Telegram Bot API orqali belgilangan `TELEGRAM_CHAT_ID` ga yuborish moduli.
- `src/components/` — qayta ishlatiladigan UI komponentlar (`EnvelopeCover`, `FloralOrnament`, `Invitation`, `AmbientPetals`, `ScrollProgress`, `Countdown`, `MusicPlayer`, `MapSection`, `RsvpForm`, `RsvpSuccessAnimation`, `ShareSection`, `Reveal`).
- `src/app/api/rsvp/route.ts` — validatsiya, spamdan himoya (honeypot + rate limit), Supabase upsert va Telegram Bot bildirishnomasi endpointi.
- `src/app/opengraph-image.tsx` — Telegram va ijtimoiy tarmoqlar uchun dinamik 1200×630 Open Graph preview rasmi.
- `supabase/schema.sql` — `rsvps` jadvali, unikal indeks va RLS siyosati.

## Tekshirilgan va bajarilgan bosqichlar
- [x] Loyiha arxitekturasi va papkalar tuzilmasi yaratildi
- [x] Asosiy taklifnoma UI/UX, konvert ochilishi, animatsiyalar, musiqa, taymer va xarita yaratildi
- [x] RSVP + Supabase + Telegram Bot bildirishnomasi + Lottie (`rsvp-success.json`) animatsiyasi integratsiya qilindi
- [x] To‘y uslubiga mos nafis scroll animatsiyalari (`ScrollProgress`, `AmbientPetals`, `Reveal` variantlari, gul chiziqlari yoyilishi va oltin nur) qo‘shildi
- [x] RSVP bo‘limiga To‘yona karta raqami (`9860483596325222`), nusxalash tugmasi va ixtiyoriy rasm yuborish (`sendPhoto`) qo‘shildi
- [x] `tsc --noEmit` 0 ta xatolik bilan o‘tdi
- [x] `npm run build` muvaffaqiyatli yakunlandi (`/`, `/api/og`, `/api/rsvp`)
- [x] Ishlab turgan server (`http://localhost:3000`) tekshirildi (`GET /` → `200`, `POST /api/rsvp` → `200 {"ok":true}`, validatsiya `400`)
- [x] `README.md` va deploy ko‘rsatmalari yangilandi
