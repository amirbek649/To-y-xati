export interface WeddingConfig {
  couple: {
    groom: string;
    bride: string;
    monogram: string;
  };
  /**
   * To'y sanasi va vaqti ISO-8601 formatida, Toshkent vaqti (+05:00) bilan.
   * Masalan: "2026-12-26T18:00:00+05:00"
   */
  dateISO: string;
  timezone: "Asia/Tashkent";
  venue: {
    name: string;
    address: string;
    landmark?: string;
    lat: number;
    lng: number;
    /** Bo'sh qoldirilsa, lat/lng koordinatalaridan avtomatik tuziladi. */
    googleMapsUrl: string;
    /** Bo'sh qoldirilsa, lat/lng koordinatalaridan avtomatik tuziladi. */
    yandexMapsUrl: string;
  };
  media: {
    /** public/ papkasiga nisbatan yo'l. Rasm bo'lmasa monogramma bezagi ko'rinadi. */
    couplePhoto: string;
    /** Telegram/Open Graph uchun 1200x630 rasm (ixtiyoriy; bo'lmasa dinamik OG rasm ishlaydi). */
    ogImage: string;
    /** public/music/ papkasidagi ruxsat etilgan audio fayl. */
    music: string;
    /** RSVP yuborilgandan keyingi Lottie JSON animatsiya yo'li. */
    rsvpAnimation: string;
  };
  share: {
    /** Bo'sh bo'lsa joriy sahifa havolasi ishlatiladi. */
    url: string;
    /** Telegram ulashish matni. */
    telegramText: string;
  };
  gift: {
    /** To'yona karta blokini ko'rsatish yoki yashirish. */
    enabled: boolean;
    title: string;
    description: string;
    cardNumber: string;
    cardLabel: string;
    cardHolder?: string;
  };
  theme: {
    cream: string;
    ivory: string;
    champagne: string;
    gold: string;
    goldLight: string;
    goldDark: string;
    ink: string;
    mutedInk: string;
  };
  texts: {
    badge: string;
    invite: string;
    coverHint: string;
    openButton: string;
    subtitle: string;
    detailsTitle: string;
    countdownTitle: string;
    today: string;
    mapTitle: string;
    mapSubtitle: string;
    rsvpTitle: string;
    rsvpSubtitle: string;
    thanksYes: string;
    thanksNo: string;
    closing: string;
    closingNote: string;
  };
}

/**
 * Yangi to'y uchun faqat shu konfiguratsiya faylini o'zgartirish kifoya.
 */
export const wedding: WeddingConfig = {
  couple: {
    groom: "Zufarbek",
    bride: "Hilola",
    monogram: "Z & H",
  },
  dateISO: "2027-01-08T18:00:00+05:00",
  timezone: "Asia/Tashkent",
  venue: {
    name: "“Yog‘du” to‘yxonasi",
    address: "Xorazm viloyati, Xiva shahri ,Farovonlik ko'chasi, 1-uy ",
    landmark: " Qibla Tozabog' majmuasi yaqinida",
    lat: 41.3714904,
    lng: 60.3414664,
    googleMapsUrl: "https://maps.app.goo.gl/XX4ybkCVC6xwNZcZ6",
    yandexMapsUrl: "https://yandex.uz/maps/-/CXw8JOos",
  },
  media: {
    couplePhoto: "/images/couple.jpg",
    ogImage: "/images/og.jpg",
    music: "/music/music.mp3",
    rsvpAnimation: "/animations/rsvp-success.json",
  },
  share: {
    url: "",
    telegramText: "Sizni Zufarbek va Hilolaning nikoh to‘yiga taklif qilamiz!",
  },
  gift: {
    enabled: true,
    title: "To‘yona uchun karta (ixtiyoriy)",
    description:
      "Masofadan tabrik yo‘llamoqchi bo‘lsangiz, karta raqamidan nusxa olishingiz va xohlasangiz chek yoki rasm yuborishingiz mumkin.",
    cardNumber: "7777777777777777",
    cardLabel: "HUMO",
    cardHolder: "",
  },
  theme: {
    cream: "#fbf7ef",
    ivory: "#fffdf9",
    champagne: "#f2e5cd",
    gold: "#b89146",
    goldLight: "#d8bd80",
    goldDark: "#8f6d2c",
    ink: "#3d3124",
    mutedInk: "#766552",
  },
  texts: {
    badge: "Nikoh to‘yiga taklifnoma",
    invite: "Sizni to‘yimizga taklif qilamiz",
    coverHint: "Qalbimiz quvonchini siz bilan baham ko‘rishni istaymiz",
    openButton: "Taklifnomani ochish",
    subtitle: "Hayotimizning eng baxtli kunida sizni yonimizda ko‘rishdan mamnun bo‘lamiz.",
    detailsTitle: "Marosim tafsilotlari",
    countdownTitle: "Baxtli kungacha qolgan vaqt",
    today: "Bugun bizning baxtli kunimiz!",
    mapTitle: "To‘yxona manzili",
    mapSubtitle: "Sizni qulay yetib kelishingiz uchun xarita va yo‘nalishlar",
    rsvpTitle: "Kelishingizni tasdiqlang",
    rsvpSubtitle: "Tashrifingiz haqida oldindan xabar bersangiz, biz uchun juda qulay bo‘ladi.",
    thanksYes: "Javobingiz uchun rahmat! Sizni to‘yimizda intizorlik bilan kutib qolamiz.",
    thanksNo: "Javobingiz uchun rahmat. Siz bilan ko‘risholmasak ham, ezgu tilaklaringiz biz uchun aziz.",
    closing: "Siz bilan birga bu kun yanada go‘zal bo‘ladi!",
    closingNote: "Hurmat va ehtirom ila",
  },
};

export const weddingTitle = `${wedding.couple.groom} & ${wedding.couple.bride} — To‘y taklifnomasi`;

export function getMapLinks() {
  const { lat, lng, googleMapsUrl, yandexMapsUrl } = wedding.venue;
  return {
    google:
      googleMapsUrl.trim() ||
      `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    yandex:
      yandexMapsUrl.trim() ||
      `https://yandex.com/maps/?pt=${lng},${lat}&z=16&l=map`,
    embed: `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`,
  };
}

export function getTelegramShareUrl(targetUrl: string): string {
  const url = wedding.share.url.trim() || targetUrl;
  const text = wedding.share.telegramText || wedding.texts.invite;
  return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
}

export function formatCardNumber(cardNumber: string): string {
  const digits = cardNumber.replace(/\D/g, "");
  return digits.replace(/(.{4})/g, "$1 ").trim() || cardNumber;
}

export function hexToRgbChannels(hex: string, fallback: string): string {
  const clean = hex.trim().replace(/^#/, "");
  const normalized =
    clean.length === 3
      ? clean
        .split("")
        .map((ch) => ch + ch)
        .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return fallback;
  }
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}
