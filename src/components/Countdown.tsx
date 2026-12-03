"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { getCountdownParts, type CountdownParts } from "@/lib/date";

export default function Countdown() {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const update = () => {
      setParts(getCountdownParts(wedding.dateISO));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!parts) {
    return (
      <div
        className="grid w-full grid-cols-4 gap-2.5 sm:gap-3"
        aria-hidden="true"
      >
        {["Kun", "Soat", "Daqiqa", "Soniya"].map((label) => (
          <div
            key={label}
            className="rounded-2xl border border-gold/25 bg-ivory/75 py-4 text-center shadow-card"
          >
            <div className="font-serif text-3xl font-semibold text-gold-dark sm:text-4xl">
              --
            </div>
            <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-ink">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (parts.isReached) {
    return (
      <div
        role="status"
        className="luxury-card w-full px-6 py-6 text-center"
      >
        <p className="font-serif text-2xl font-semibold text-gold-dark sm:text-3xl">
          {wedding.texts.today}
        </p>
      </div>
    );
  }

  const cells = [
    { label: "Kun", value: parts.days },
    { label: "Soat", value: parts.hours },
    { label: "Daqiqa", value: parts.minutes },
    { label: "Soniya", value: parts.seconds },
  ];

  return (
    <div className="w-full space-y-2.5">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-ink">
        {wedding.texts.countdownTitle}
      </p>
      <div
        className="grid w-full grid-cols-4 gap-2.5 sm:gap-3"
        role="timer"
        aria-label="To‘y boshlanishigacha qolgan vaqt"
      >
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="rounded-2xl border border-gold/30 bg-ivory/85 py-3.5 text-center shadow-card backdrop-blur-sm sm:py-4"
          >
            <div className="font-serif text-3xl font-semibold leading-none text-gold-dark tabular-nums sm:text-4xl">
              {String(cell.value).padStart(2, "0")}
            </div>
            <div className="mt-1.5 text-[10px] font-medium uppercase tracking-widest text-muted-ink sm:text-[11px]">
              {cell.label}
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-muted-ink/80">Toshkent vaqti bilan (UTC+5)</p>
    </div>
  );
}
