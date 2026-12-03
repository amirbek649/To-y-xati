"use client";

import { Sparkles } from "lucide-react";
import { wedding } from "@/config/wedding";
import { CornerFlourish, FloralDivider, WaxSeal } from "./FloralOrnament";

interface EnvelopeCoverProps {
  dateLabel: string;
  isOpening: boolean;
  onOpen: () => void;
}

export default function EnvelopeCover({
  dateLabel,
  isOpening,
  onOpen,
}: EnvelopeCoverProps) {
  return (
    <section
      aria-label="Taklifnoma muqovasi"
      className={`relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-10 ${
        isOpening ? "animate-envelope-exit pointer-events-none" : ""
      }`}
    >
      {/* Yumshoq fon nurlari */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(216,189,128,0.28),transparent_55%),radial-gradient(circle_at_bottom,rgba(184,145,70,0.16),transparent_60%)]"
      />

      {/* Konvert kartasi */}
      <div className="luxury-card envelope-ready relative w-full max-w-md overflow-hidden px-6 pb-10 pt-8 text-center sm:px-10 sm:pb-12 sm:pt-10">
        <CornerFlourish position="top-left" />
        <CornerFlourish position="top-right" />
        <CornerFlourish position="bottom-left" />
        <CornerFlourish position="bottom-right" />

        {/* Konvert ustki qopqog'i (flap) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none mx-auto mb-4 flex flex-col items-center transition-transform duration-700 ${
            isOpening ? "-translate-y-4 scale-95 opacity-60" : "animate-float-slow"
          }`}
        >
          <div className="relative h-14 w-full max-w-[260px]">
            <svg
              viewBox="0 0 260 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full text-gold/45"
            >
              <path
                d="M6 10L130 56L254 10"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 6H246"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeDasharray="3 4"
              />
            </svg>
            <div className="absolute left-1/2 top-5 -translate-x-1/2">
              <WaxSeal monogram={wedding.couple.monogram} />
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-gold-dark">
            {wedding.texts.badge}
          </p>

          <p className="font-serif text-2xl italic text-ink/90 sm:text-[1.7rem]">
            {wedding.texts.invite}
          </p>

          <h1 className="font-serif text-4xl font-semibold tracking-tight text-gold-dark sm:text-5xl">
            {wedding.couple.groom} <span className="font-normal text-gold">&amp;</span>{" "}
            {wedding.couple.bride}
          </h1>

          <FloralDivider className="py-1" />

          <p className="text-sm font-medium tracking-wide text-muted-ink">
            {dateLabel}
          </p>

          <p className="mx-auto max-w-xs text-sm leading-relaxed text-muted-ink">
            {wedding.texts.coverHint}
          </p>

          <div className="pt-3">
            <button
              type="button"
              onClick={onOpen}
              disabled={isOpening}
              className="btn-primary w-full sm:w-auto sm:min-w-[230px]"
            >
              <span
                aria-hidden="true"
                className="animate-gold-sheen pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <Sparkles className="relative h-4 w-4" aria-hidden="true" />
              <span className="relative">{wedding.texts.openButton}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
