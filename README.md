# Zamonaviy o‘zbekcha to‘y taklifnomasi (Next.js + Tailwind CSS + Supabase)

Telegram orqali havola ko‘rinishida yuboriladigan, mobil qurilmalarga mos (**mobile-first**), nafis dizaynli interaktiv elektron to‘y taklifnomasi web-sayti.

## Asosiy imkoniyatlar

- **Konvert ochilish ekrani**: animatsiyali muqova, monogramma muhri va `"Taklifnomani ochish"` tugmasi.
- **Kelin va kuyov bo‘limi**: nafis serif tipografiya, arkali rasm ramkasi (rasm bo‘lmasa avtomatik monogramma bezagi ko‘rinadi).
- **To‘y ma’lumotlari va real-vaqt taymer**: `Asia/Tashkent` (UTC+5) vaqt zonasida aniq sana, hafta kuni, soat va soniyalargacha teskari sanoq (`Bugun bizning baxtli kunimiz!` holati bilan).
- **Fon musiqasi**: ochilish tugmasi bilan boshlanadigan, brauzer autoplay cheklovlariga mos va istalgan payt yoqib-o‘chiriladigan audio boshqaruv.
- **To‘yxona xaritasi**: mobil ekranga moslashtirilgan xarita hamda Google Maps / Yandex Maps ilovalariga to‘g‘ridan-to‘g‘ri havolalar.
- **RSVP (Kelish-kelmaslikni tasdiqlash)**: Supabase bazasiga saqlash, takroriy yozuvlarning oldini olish (`guest_key` bo‘yicha upsert), validatsiya, spamdan himoya (honeypot + rate limit) va sozlanmagan holatda ham tushunarli yo‘riqnoma.
- **Telegram ulashish va Open Graph preview**: Telegramda havola yuborilganda chiroyli 1200×630 preview kartasi (dinamik `opengraph-image.tsx` yoki maxsus `public/images/og.jpg`).

## Texnologiyalar

- **Next.js (App Router)** va **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (`@supabase/supabase-js`)
- **Lucide Icons** (`lucide-react`)

## Loyiha tuzilmasi

```text
src/
  app/
    api/rsvp/route.ts       # RSVP saqlash API endpointi
    globals.css             # Animatsiyalar va asosiy stillar
    layout.tsx              # Shriftlar va SEO/OpenGraph metadata
    opengraph-image.tsx     # Telegram uchun dinamik 1200x630 preview
    page.tsx                # Asosiy sahifa (server-side tekshiruvlar)
  components/
    EnvelopeCover.tsx       # Konvert ochilish ekrani
    Invitation.tsx          # Asosiy taklifnoma sahifasi
    Countdown.tsx           # Real-vaqt taymer
    MusicPlayer.tsx         # Fon musiqasi tugmasi
    MapSection.tsx          # Xarita va manzil
    RsvpForm.tsx            # RSVP forma
    ShareSection.tsx        # Yakuniy ekran va Telegram ulashish
    FloralOrnament.tsx      # SVG gul bezaklari va muhr
    Reveal.tsx              # Scroll animatsiyasi
  config/
    wedding.ts              # Barcha to'y ma'lumotlari uchun yagona konfiguratsiya
  lib/
    date.ts                 # Asia/Tashkent sana va taymer funksiyalari
    supabase.ts             # Server-side Supabase mijozi
    telegram.ts             # RSVP javoblarini Telegram botga yuborish
supabase/
  schema.sql                # rsvps jadvali va RLS SQL skripti
```

## O‘rnatish va lokal ishga tushirish

1. Bog‘liqliklarni o‘rnating:
   ```bash
   npm install
   ```

2. `.env.example` dan nusxa olib `.env.local` faylini tekshiring:
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

3. **Supabase bazasini sozlash (ixtiyoriy yoki Telegram Bot bilan birga)**:
   - [supabase.com](https://supabase.com) da yangi loyiha yarating.
   - Chap menyudan **SQL Editor** ga kiring va [`supabase/schema.sql`](./supabase/schema.sql) ichidagi SQL kodni ishga tushiring.
   - **Project Settings → API** bo‘limidan `Project URL` ni `SUPABASE_URL` ga, `service_role` kalitini esa `SUPABASE_SERVICE_ROLE_KEY` ga yozing.
   - Muhim: `SUPABASE_SERVICE_ROLE_KEY` faqat serverda (`src/app/api/rsvp/route.ts`) ishlatiladi, unga hech qachon `NEXT_PUBLIC_` prefiksini qo‘shmang.

4. **Telegram Bot orqali xabar olishni ulash (juda qulay!)**:
   - Telegram’da `@BotFather` ga kiring → `/newbot` buyrug‘ini bering → bot nomi va username tanlang → sizga berilgan **Bot Token** ni `.env.local` dagi `TELEGRAM_BOT_TOKEN` ga yozing.
   - O‘zingiz yaratgan botga kirib **Start** tugmasini bosing (bot sizga yozishi uchun shart).
   - Telegram’da `@userinfobot` (yoki `@getmyid_bot`) ga kirib o‘z `Id` raqamingizni oling va `TELEGRAM_CHAT_ID` ga yozing (kelin va kuyov ikkalasiga ham borishi uchun vergul bilan ajratish mumkin: `123456789,987654321`).
   - Endi har safar mehmon RSVP formasini yuborganda, sizga Telegramdan mehmonning ismi, kelish-kelmasligi, soni va izohi yozilgan chiroyli xabar keladi!

   > **Eslatma:** Supabase yoki Telegram Bot’dan faqat bittasi ulangan bo‘lsa ham RSVP ishlaydi; ikkalasi ham ulansa, javoblar ham bazada saqlanadi, ham Telegramga keladi.

5. Ishlab chiqish serverini ishga tushiring:
   ```bash
   npm run dev
   ```
   Brauzerda `https://t.me/zufarbek01` manzilini oching.

## To‘y ma’lumotlarini qanday o‘zgartirish kerak?

Yangi to‘y uchun faqat **`src/config/wedding.ts`** faylini tahrirlash kifoya:

- `couple.groom`, `couple.bride`, `couple.monogram` — kelin-kuyov ismlari va muhr harflari.
- `dateISO` — to‘y sanasi va vaqti Toshkent vaqti bilan (`+05:00`), masalan `"2026-12-26T18:00:00+05:00"`.
- `venue` — to‘yxona nomi, manzili, mo‘ljal va `lat` / `lng` koordinatalari (agar `googleMapsUrl` yoki `yandexMapsUrl` bo‘sh qoldirilsa, koordinatalardan avtomatik tuziladi).
- `theme` — saytning krem, shampan, oltin va matn ranglari.
- `texts` — barcha o‘zbekcha sarlavha va xabar matnlari.
- `share` — Telegramda ulashiladigan matn va havola.

### Rasm va musiqa qo‘shish (ixtiyoriy)

- **Kelin-kuyov rasmi**: `public/images/couple.jpg` faylini joylashtiring (fayl bo‘lmasa, dizayn buzilmasdan nafis monogramma ramkasi ko‘rinadi).
- **Telegram preview rasmi**: `public/images/og.jpg` (1200×630 piksel) qo‘yishingiz mumkin; agar qo‘yilmasa, `src/app/opengraph-image.tsx` avtomatik chiroyli preview rasm yaratib beradi.
- **Fon musiqasi**: o‘zingizga tegishli yoki ruxsat etilgan audio faylni `public/music/music.mp3` nomi bilan joylashtiring (fayl bo‘lmasa ham sayt xatosiz ishlaydi).

## Vercel orqali deploy qilish

1. Loyihani GitHub repositoriyasiga yuklang (`.env.local` fayli `.gitignore` da bo‘lgani uchun GitHub’ga yuklanmaydi).
2. [vercel.com](https://vercel.com) ga kiring → **Add New Project** → GitHub repositoriyani tanlang.
3. **Environment Variables** bo‘limiga quyidagilarni qo‘shing:
   - `NEXT_PUBLIC_SITE_URL` — Vercel beradigan domen manzili (masalan, `https://abdulloh-madina.vercel.app`) — Telegram Open Graph preview to‘g‘ri ishlashi uchun muhim.
   - `SUPABASE_URL` — Supabase Project URL.
   - `SUPABASE_SERVICE_ROLE_KEY` — Supabase `service_role` kaliti.
   - `TELEGRAM_BOT_TOKEN` — Telegram bot tokeni (`@BotFather` dan).
   - `TELEGRAM_CHAT_ID` — xabar qabul qiluvchi chat ID (yoki vergul bilan bir nechta ID).
4. **Deploy** tugmasini bosing.
5. Mehmonlardan kelgan RSVP javoblarini **Supabase → Table Editor → `rsvps`** jadvalidan real vaqtda ko‘rib borishingiz mumkin.
