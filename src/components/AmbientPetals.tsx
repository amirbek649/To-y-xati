"use client";

interface PetalItem {
  left: string;
  size: number;
  duration: string;
  delay: string;
  reverse?: boolean;
  kind: "petal" | "sparkle";
}

const ITEMS: PetalItem[] = [
  { left: "8%", size: 12, duration: "19s", delay: "0s", kind: "petal" },
  { left: "22%", size: 8, duration: "16s", delay: "-5s", reverse: true, kind: "sparkle" },
  { left: "38%", size: 11, duration: "22s", delay: "-11s", kind: "petal" },
  { left: "62%", size: 9, duration: "18s", delay: "-3s", reverse: true, kind: "sparkle" },
  { left: "78%", size: 12, duration: "21s", delay: "-8s", kind: "petal" },
  { left: "91%", size: 8, duration: "17s", delay: "-13s", reverse: true, kind: "sparkle" },
];

export default function AmbientPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {ITEMS.map((item, idx) => (
        <div
          key={idx}
          style={
            {
              left: item.left,
              top: "-6%",
              "--petal-duration": item.duration,
              "--petal-delay": item.delay,
            } as React.CSSProperties
          }
          className={`absolute text-gold/40 ${
            item.reverse ? "petal-drift-reverse" : "petal-drift"
          }`}
        >
          {item.kind === "petal" ? (
            <svg
              width={item.size}
              height={item.size * 1.3}
              viewBox="0 0 12 16"
              fill="currentColor"
            >
              <path d="M6 0C9.5 3.5 11.5 7.5 10.2 11.8C9.2 14.7 6.8 16 6 16C5.2 16 2.8 14.7 1.8 11.8C0.5 7.5 2.5 3.5 6 0Z" />
            </svg>
          ) : (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 12 12"
              fill="currentColor"
            >
              <path d="M6 0L7.3 4.7L12 6L7.3 7.3L6 12L4.7 7.3L0 6L4.7 4.7L6 0Z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
