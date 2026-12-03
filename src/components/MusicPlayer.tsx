"use client";

import { Music, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  playing: boolean;
  unavailable: boolean;
  onToggle: () => void;
}

export default function MusicPlayer({
  playing,
  unavailable,
  onToggle,
}: MusicPlayerProps) {
  if (unavailable) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Fon musiqasini o‘chirish" : "Fon musiqasini yoqish"}
      aria-pressed={playing}
      className="fixed right-4 top-4 z-30 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory/90 px-3.5 py-2.5 text-xs font-medium text-gold-dark shadow-card backdrop-blur-md transition hover:border-gold hover:bg-ivory active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-6 sm:top-6"
    >
      {playing ? (
        <>
          <Music className="h-4 w-4 text-gold-dark" aria-hidden="true" />
          <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
            <span className="eq-bar-1 h-full w-0.5 origin-bottom rounded-full bg-gold" />
            <span className="eq-bar-2 h-full w-0.5 origin-bottom rounded-full bg-gold" />
            <span className="eq-bar-3 h-full w-0.5 origin-bottom rounded-full bg-gold" />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 text-muted-ink" aria-hidden="true" />
          <span className="hidden sm:inline">Musiqa</span>
        </>
      )}
    </button>
  );
}
