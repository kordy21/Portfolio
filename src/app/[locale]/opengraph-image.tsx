import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/constants";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.title}, Frontend Specialist`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// English for both locales: ImageResponse does not shape Arabic text correctly.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#0b0d12",
          color: "#f5f5f5",
        }}
      >
        <div style={{ fontSize: 78, fontWeight: 700 }}>{SITE_CONFIG.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#ccff33" }}>
          {`${SITE_CONFIG.title} · Frontend Specialist`}
        </div>
        <div style={{ fontSize: 30, marginTop: 48, color: "#a1a1aa" }}>
          React.js · Next.js · TypeScript
        </div>
      </div>
    ),
    size
  );
}
