import { ImageResponse } from "next/og";
import { wedding } from "@/config/wedding";
import { formatTashkentDate } from "@/lib/date";

export const runtime = "edge";
export const alt = `${wedding.couple.groom} & ${wedding.couple.bride} — To‘y taklifnomasi`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const dateInfo = formatTashkentDate(wedding.dateISO, wedding.timezone);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${wedding.theme.cream} 0%, ${wedding.theme.champagne} 100%)`,
          padding: "44px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: wedding.theme.ivory,
            border: `2px solid ${wedding.theme.gold}`,
            borderRadius: "36px",
            padding: "48px",
            textAlign: "center",
            boxShadow: "0 24px 60px rgba(102, 76, 33, 0.14)",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: wedding.theme.goldDark,
              marginBottom: 20,
            }}
          >
            {wedding.texts.badge}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 32,
              fontStyle: "italic",
              color: wedding.theme.ink,
              marginBottom: 18,
            }}
          >
            {wedding.texts.invite}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 82,
              fontWeight: 700,
              color: wedding.theme.goldDark,
              marginBottom: 26,
            }}
          >
            {wedding.couple.groom} &amp; {wedding.couple.bride}
          </div>

          <div
            style={{
              display: "flex",
              width: "220px",
              height: "2px",
              backgroundColor: wedding.theme.goldLight,
              marginBottom: 26,
            }}
          />

          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: wedding.theme.ink,
              marginBottom: 10,
            }}
          >
            {dateInfo.fullDateText} • {dateInfo.weekdayName}, soat {dateInfo.timeText}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: wedding.theme.mutedInk,
            }}
          >
            {wedding.venue.name}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
