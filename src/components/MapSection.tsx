"use client";

import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { getMapLinks, wedding } from "@/config/wedding";
import { FloralDivider } from "./FloralOrnament";

export default function MapSection() {
  const maps = getMapLinks();

  return (
    <div className="luxury-card w-full space-y-5 p-6 text-center sm:p-8">
      <div className="space-y-2">
        <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-champagne/45 text-gold-dark">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-3xl font-semibold text-gold-dark sm:text-4xl">
          {wedding.texts.mapTitle}
        </h2>
        <p className="text-sm text-muted-ink">{wedding.texts.mapSubtitle}</p>
      </div>

      <FloralDivider />

      <div className="space-y-1.5">
        <p className="font-serif text-2xl font-medium text-ink">
          {wedding.venue.name}
        </p>
        <p className="text-sm leading-relaxed text-muted-ink">
          {wedding.venue.address}
        </p>
        {wedding.venue.landmark && (
          <p className="text-xs italic text-muted-ink/85">
            Mo‘ljal: {wedding.venue.landmark}
          </p>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gold/30 bg-champagne/30 shadow-inner">
        <iframe
          title={`${wedding.venue.name} xaritasi`}
          src={maps.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full border-0 sm:aspect-[16/10]"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
        <a
          href={maps.google}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          <span>Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
        </a>
        <a
          href={maps.yandex}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline w-full"
        >
          <MapPin className="h-4 w-4" aria-hidden="true" />
          <span>Yandex Maps</span>
          <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
