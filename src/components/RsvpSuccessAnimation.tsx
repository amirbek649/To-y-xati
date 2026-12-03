"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { wedding } from "@/config/wedding";

const LottieSvg = dynamic(
  () => import("lottie-react").then((mod) => mod.LottieSvg),
  { ssr: false }
);

export default function RsvpSuccessAnimation() {
  const [animationData, setAnimationData] = useState<object | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    if (mq?.matches) {
      setReducedMotion(true);
      return;
    }

    const src = wedding.media.rsvpAnimation?.trim();
    if (!src) return;

    let cancelled = false;
    fetch(src)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json && typeof json === "object") {
          setAnimationData(json as object);
        }
      })
      .catch(() => {
        // Animatsiya yuklanmasa, standart tasdiq belgisi ko'rinadi
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (reducedMotion || !animationData) {
    return (
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white shadow-card">
        <Check className="h-7 w-7" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="mx-auto h-36 w-36 sm:h-40 sm:w-40" aria-hidden="true">
      <LottieSvg
        src={animationData}
        loop={false}
        autoplay
        className="h-full w-full"
      />
    </div>
  );
}
