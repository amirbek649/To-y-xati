"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ChevronDown, Clock, Sparkles } from "lucide-react";
import { hexToRgbChannels, wedding } from "@/config/wedding";
import { formatTashkentDate } from "@/lib/date";
import AmbientPetals from "./AmbientPetals";
import Countdown from "./Countdown";
import EnvelopeCover from "./EnvelopeCover";
import { CornerFlourish, FloralDivider } from "./FloralOrnament";
import MapSection from "./MapSection";
import MusicPlayer from "./MusicPlayer";
import Reveal from "./Reveal";
import RsvpForm from "./RsvpForm";
import ScrollProgress from "./ScrollProgress";
import ShareSection from "./ShareSection";

interface InvitationProps {
  hasCouplePhoto: boolean;
  hasMusicFile: boolean;
  rsvpConfigured: boolean;
}

export default function Invitation({
  hasCouplePhoto,
  hasMusicFile,
  rsvpConfigured,
}: InvitationProps) {
  const [stage, setStage] = useState<"cover" | "opening" | "open">("cover");
  const [playing, setPlaying] = useState(false);
  const [musicUnavailable, setMusicUnavailable] = useState(!hasMusicFile);
  const [photoFailed, setPhotoFailed] = useState(!hasCouplePhoto);
  const audioRef = useRef<HTMLAudioElement>(null);

  const dateInfo = useMemo(
    () => formatTashkentDate(wedding.dateISO, wedding.timezone),
    []
  );

  // Konfiguratsiyadagi dizayn ranglarini CSS RGB o'zgaruvchilarga ulash
  const themeStyle = useMemo(
    () =>
      ({
        "--color-cream-rgb": hexToRgbChannels(wedding.theme.cream, "251 247 239"),
        "--color-ivory-rgb": hexToRgbChannels(wedding.theme.ivory, "255 253 249"),
        "--color-champagne-rgb": hexToRgbChannels(wedding.theme.champagne, "242 229 205"),
        "--color-gold-rgb": hexToRgbChannels(wedding.theme.gold, "184 145 70"),
        "--color-gold-light-rgb": hexToRgbChannels(wedding.theme.goldLight, "216 189 128"),
        "--color-gold-dark-rgb": hexToRgbChannels(wedding.theme.goldDark, "143 109 44"),
        "--color-ink-rgb": hexToRgbChannels(wedding.theme.ink, "61 49 36"),
        "--color-muted-ink-rgb": hexToRgbChannels(wedding.theme.mutedInk, "118 101 82"),
      }) as React.CSSProperties,
    []
  );

  useEffect(() => {
    if (stage !== "opening") return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = prefersReducedMotion ? 20 : 580;

    const timer = setTimeout(() => {
      setStage("open");
      window.scrollTo({ top: 0, behavior: "auto" });
    }, delay);

    return () => clearTimeout(timer);
  }, [stage]);

  async function handleOpenInvitation() {
    if (stage !== "cover") return;
    setStage("opening");

    if (!musicUnavailable && audioRef.current) {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        // Brauzer autoplay cheklovi yoki fayl yuklanmagan holat
        setPlaying(false);
      }
    }
  }

  async function handleToggleMusic() {
    const audio = audioRef.current;
    if (!audio || musicUnavailable) return;

    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch {
      setPlaying(false);
    }
  }

  return (
    <div
      style={themeStyle}
      className="min-h-screen bg-gradient-to-b from-cream via-ivory to-champagne/55 text-ink"
    >
      {hasMusicFile && (
        <audio
          ref={audioRef}
          src={wedding.media.music}
          loop
          preload="metadata"
          onError={() => {
            setPlaying(false);
            setMusicUnavailable(true);
          }}
        />
      )}

      {stage !== "open" ? (
        <EnvelopeCover
          dateLabel={`${dateInfo.fullDateText} • ${dateInfo.weekdayName}`}
          isOpening={stage === "opening"}
          onOpen={handleOpenInvitation}
        />
      ) : (
        <>
          <ScrollProgress />
          <AmbientPetals />
          <main className="animate-invitation-enter relative z-10 mx-auto flex max-w-xl flex-col gap-12 px-4 pb-20 pt-14 sm:gap-16 sm:px-6 sm:pt-16">
            <MusicPlayer
              playing={playing}
              unavailable={musicUnavailable}
              onToggle={handleToggleMusic}
            />

            {/* 1. Kelin va kuyov haqida */}
            <section
              aria-label="Kelin va kuyov"
              className="flex flex-col items-center pt-4 text-center"
            >
              <span
                style={{ "--hero-delay": "80ms" } as React.CSSProperties}
                className="hero-stagger inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-ivory/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-gold-dark shadow-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {wedding.texts.badge}
              </span>

              {/* Arkali rasm yoki monogramma ramkasi */}
              <div
                style={{ "--hero-delay": "200ms" } as React.CSSProperties}
                className="hero-stagger relative mt-7 p-2"
              >
                <div className="relative h-64 w-52 overflow-hidden rounded-t-full rounded-b-3xl border-2 border-gold/45 bg-gradient-to-b from-champagne/60 via-ivory to-champagne/40 shadow-soft sm:h-72 sm:w-60">
                  <div className="pointer-events-none absolute inset-2 z-10 rounded-t-full rounded-b-2xl border border-gold/30" />
                  <span
                    aria-hidden="true"
                    className="animate-gold-sheen pointer-events-none absolute inset-y-0 z-10 w-10 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  {!photoFailed ? (
                    <Image
                      src={wedding.media.couplePhoto}
                      alt={`${wedding.couple.groom} va ${wedding.couple.bride}`}
                      fill
                      priority
                      sizes="(max-width: 640px) 208px, 240px"
                      className="object-cover"
                      onError={() => setPhotoFailed(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/45 bg-ivory/90 shadow-inner">
                        <span className="font-serif text-3xl font-semibold tracking-wider text-gold-dark">
                          {wedding.couple.monogram}
                        </span>
                      </div>
                      <FloralDivider className="scale-90" />
                      <span className="text-[11px] uppercase tracking-[0.24em] text-muted-ink">
                        {dateInfo.year}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <h1
                style={{ "--hero-delay": "340ms" } as React.CSSProperties}
                className="hero-stagger mt-7 font-serif text-5xl font-semibold leading-tight tracking-tight text-gold-dark sm:text-6xl"
              >
                {wedding.couple.groom}{" "}
                <span className="font-normal text-gold">&amp;</span>{" "}
                {wedding.couple.bride}
              </h1>

              <FloralDivider className="my-4" />

              <p
                style={{ "--hero-delay": "460ms" } as React.CSSProperties}
                className="hero-stagger max-w-md font-serif text-xl italic leading-relaxed text-ink/90 sm:text-2xl"
              >
                {wedding.texts.subtitle}
              </p>

              <div
                style={{ "--hero-delay": "620ms" } as React.CSSProperties}
                aria-hidden="true"
                className="hero-stagger mt-7 flex flex-col items-center gap-1 text-gold-dark/70"
              >
                <span className="text-[10px] uppercase tracking-[0.26em]">
                  Pastga aylantiring
                </span>
                <ChevronDown className="animate-scroll-cue h-4 w-4" />
              </div>
            </section>

            {/* 2. To'y tafsilotlari va Taymer */}
            <section
              aria-label="To‘y ma’lumotlari va taymer"
              className="flex flex-col items-center gap-6 text-center"
            >
              <Reveal variant="unfold" className="w-full">
                <div className="luxury-card relative w-full space-y-5 overflow-hidden px-6 py-8 sm:px-10 sm:py-10">
                  <CornerFlourish position="top-left" />
                  <CornerFlourish position="top-right" />
                  <CornerFlourish position="bottom-left" />
                  <CornerFlourish position="bottom-right" />

                  <p className="text-xs font-medium uppercase tracking-[0.26em] text-gold-dark">
                    {wedding.texts.detailsTitle}
                  </p>

                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-gold-dark">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span className="text-xs font-medium uppercase tracking-[0.2em]">
                        {dateInfo.weekdayName}
                      </span>
                    </div>
                    <p className="font-serif text-4xl font-semibold text-gold-dark sm:text-[2.6rem]">
                      {dateInfo.fullDateText}
                    </p>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-champagne/55 px-4 py-1 text-sm font-medium text-ink">
                      <Clock className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                      <span>Boshlanishi: soat {dateInfo.timeText}</span>
                    </div>
                  </div>

                  <FloralDivider />

                  <div className="space-y-1.5">
                    <p className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                      {wedding.venue.name}
                    </p>
                    <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-ink">
                      {wedding.venue.address}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="scale-soft" delayMs={120} className="w-full">
                <Countdown />
              </Reveal>
            </section>

            {/* 3. To'yxona xaritasi */}
            <Reveal variant="unfold">
              <section aria-label="To‘yxona xaritasi">
                <MapSection />
              </section>
            </Reveal>

            {/* 4. RSVP — Kelish-kelmaslikni tasdiqlash */}
            <Reveal variant="unfold">
              <section aria-label="Kelish-kelmaslikni tasdiqlash">
                <RsvpForm isConfigured={rsvpConfigured} />
              </section>
            </Reveal>

            {/* 5. Yakuniy ekran va Telegram ulashish */}
            <Reveal variant="rise">
              <ShareSection />
            </Reveal>
          </main>
        </>
      )}
    </div>
  );
}
