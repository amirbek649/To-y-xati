import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { wedding, weddingTitle } from "@/config/wedding";
import { formatTashkentDate } from "@/lib/date";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

function getSiteBaseUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && (raw.startsWith("https://") || raw.startsWith("http://"))) {
    try {
      return new URL(raw);
    } catch {
      // Noto'g'ri URL bo'lsa localhost qaytariladi
    }
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

function resolveOgImageUrl(): string {
  const cleanPath = wedding.media.ogImage.split("?")[0].trim();
  const rel = cleanPath.replace(/^\//, "");
  if (rel) {
    const abs = path.join(process.cwd(), "public", rel);
    if (fs.existsSync(abs)) {
      const hash = crypto
        .createHash("sha256")
        .update(fs.readFileSync(abs))
        .digest("hex")
        .slice(0, 10);
      return `/${rel}?v=${hash}`;
    }
  }
  return "/api/og";
}

export function generateMetadata(): Metadata {
  const dateInfo = formatTashkentDate(wedding.dateISO, wedding.timezone);
  const description = `${wedding.texts.invite} • ${dateInfo.fullDateText}, soat ${dateInfo.timeText} • ${wedding.venue.name}`;
  const ogImageUrl = resolveOgImageUrl();

  return {
    metadataBase: getSiteBaseUrl(),
    title: weddingTitle,
    description,
    openGraph: {
      title: weddingTitle,
      description,
      type: "website",
      locale: "uz_UZ",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: weddingTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: weddingTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export const viewport: Viewport = {
  themeColor: wedding.theme.cream,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
