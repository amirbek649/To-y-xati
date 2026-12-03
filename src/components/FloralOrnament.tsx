export function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-gold/75 ${className}`}
      aria-hidden="true"
    >
      <span className="floral-line h-px w-12 origin-right bg-gradient-to-r from-transparent to-gold/55 sm:w-16" />
      <svg
        width="36"
        height="20"
        viewBox="0 0 36 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="floral-bloom shrink-0"
      >
        <path
          d="M18 3C16.2 6.8 14.5 9.2 11 10C14.5 10.8 16.2 13.2 18 17C19.8 13.2 21.5 10.8 25 10C21.5 9.2 19.8 6.8 18 3Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 10C8 8.3 5.2 8.2 2.5 10C5.2 11.8 8 11.7 10.5 10Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 10C28 8.3 30.8 8.2 33.5 10C30.8 11.8 28 11.7 25.5 10Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="10" r="1.4" fill="currentColor" />
      </svg>
      <span className="floral-line h-px w-12 origin-left bg-gradient-to-l from-transparent to-gold/55 sm:w-16" />
    </div>
  );
}

export function CornerFlourish({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const rotateClass = {
    "top-left": "left-3 top-3",
    "top-right": "right-3 top-3 scale-x-[-1]",
    "bottom-left": "bottom-3 left-3 scale-y-[-1]",
    "bottom-right": "bottom-3 right-3 scale-[-1]",
  }[position];

  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`corner-flourish pointer-events-none absolute text-gold/35 ${rotateClass}`}
    >
      <path
        d="M2 24C2 11.8 11.8 2 24 2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M7 18C7 11.9 11.9 7 18 7"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M4 11C7.2 11 9.5 8.8 10 5.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="24" cy="2" r="1.3" fill="currentColor" />
      <circle cx="2" cy="24" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function WaxSeal({ monogram }: { monogram: string }) {
  return (
    <div
      className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-gold-light/80 bg-gradient-to-br from-gold-light via-gold to-gold-dark text-ivory shadow-lg ring-4 ring-gold/15"
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-1 rounded-full border border-ivory/40" />
      <span className="animate-gold-sheen pointer-events-none absolute inset-y-0 w-6 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      <span className="relative font-serif text-base font-semibold tracking-wider">
        {monogram}
      </span>
    </div>
  );
}
