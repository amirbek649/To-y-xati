const UZ_MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
] as const;

const UZ_WEEKDAYS = [
  "Yakshanba",
  "Dushanba",
  "Seshanba",
  "Chorshanba",
  "Payshanba",
  "Juma",
  "Shanba",
] as const;

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export interface TashkentDateInfo {
  year: number;
  monthIndex: number;
  day: number;
  monthName: string;
  weekdayName: string;
  timeText: string;
  fullDateText: string;
}

/**
 * Asia/Tashkent vaqt zonasi bo'yicha deterministik o'zbekcha sana va vaqt formati.
 * Server va brauzer o'rtasida hydration tafovuti chiqmasligi uchun en-US qismlaridan foydalanadi.
 */
export function formatTashkentDate(
  dateISO: string,
  timeZone = "Asia/Tashkent"
): TashkentDateInfo {
  const date = new Date(dateISO);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  const year = Number(get("year"));
  const monthIndex = Math.max(0, Math.min(11, Number(get("month")) - 1));
  const day = Number(get("day"));
  const weekdayIdx = WEEKDAY_MAP[get("weekday")] ?? 0;
  const hour = get("hour") === "24" ? "00" : get("hour").padStart(2, "0");
  const minute = get("minute").padStart(2, "0");

  const monthName = UZ_MONTHS[monthIndex];
  const weekdayName = UZ_WEEKDAYS[weekdayIdx];
  const timeText = `${hour}:${minute}`;
  const fullDateText = `${day}-${monthName}, ${year}-yil`;

  return {
    year,
    monthIndex,
    day,
    monthName,
    weekdayName,
    timeText,
    fullDateText,
  };
}

export interface CountdownParts {
  isReached: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getCountdownParts(
  targetISO: string,
  nowMs: number = Date.now()
): CountdownParts {
  const targetMs = new Date(targetISO).getTime();
  const diff = targetMs - nowMs;

  if (!Number.isFinite(diff) || diff <= 0) {
    return { isReached: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { isReached: false, days, hours, minutes, seconds };
}
