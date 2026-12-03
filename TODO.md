# Bajariladigan ishlar (TODO)

## Asosiy bosqichlar
- [x] `src/config/wedding.ts` ni ranglar, matnlar, Telegram share va xarita sozlamalari bilan kengaytirish
- [x] `src/lib/date.ts`, `src/lib/supabase.ts` va `src/lib/telegram.ts` yordamchi modullarini yaratish
- [x] Nafis konvert ochilish ekrani (`EnvelopeCover`), gul bezaklari (`FloralOrnament`), musiqa, taymer, xarita va ulashish bo‘limlarini yaratish
- [x] `/api/rsvp` endpointiga validatsiya, rate-limit, honeypot, Supabase va Telegram Bot bildirishnomalarini ulash
- [x] `public/animations/rsvp-success.json` Lottie animatsiyasini `RsvpSuccessAnimation` orqali `RsvpForm` ga ulash
- [x] `tsc --noEmit`, `npm run build` va ishlab turgan server endpointlarini tekshirish
- [x] `README.md` ni to‘liq o‘rnatish, Telegram Bot va Vercel deploy qo‘llanmasi bilan yangilash

## Foydalanuvchi uchun keyingi qadamlar (ixtiyoriy)
- [ ] Agar RSVP javoblarini jadval ko‘rinishida bazada ham saqlamoqchi bo‘lsangiz: `.env.local` ga `SUPABASE_URL` va `SUPABASE_SERVICE_ROLE_KEY` kiriting hamda `supabase/schema.sql` ni ishga tushiring
- [ ] `public/images/couple.jpg` fayliga kelin-kuyov rasmini joylashtiring (bo‘lmasa nafis monogramma ko‘rinadi)
- [ ] `public/images/og.jpg` (1200×630) qo‘yishingiz mumkin (bo‘lmasa dinamik `opengraph-image.tsx` ishlaydi)
- [ ] `public/music/music.mp3` fayliga ruxsat etilgan fon musiqasini joylashtiring
