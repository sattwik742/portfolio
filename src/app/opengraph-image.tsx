import { PROFILE } from "@/data/portfolio";
import { ImageResponse } from "next/og";

export const alt = `${PROFILE.name} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          color: "#ededed",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          border: "1px solid #262626",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "24px",
            color: "#a1a1aa",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "10px",
              border: "1px solid #3f3f46",
              background: "#111111",
              color: "#ededed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "20px",
            }}
          >
            {PROFILE.initials}
          </div>
          <span>SATTWIK.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.08,
            }}
          >
            {PROFILE.name}
          </div>
          <div style={{ display: "flex", fontSize: "28px", color: "#a1a1aa" }}>
            {`${PROFILE.role} · Kolkata, India`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262626",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#71717a",
          }}
        >
          <span>Java · Python · HTML/CSS/JS · PostgreSQL · MySQL · Oracle</span>
          <span style={{ color: "#ededed" }}>MCA CGPA 8.19</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
