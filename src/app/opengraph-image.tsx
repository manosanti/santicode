import { ImageResponse } from "next/og";
import { AUTHOR_NAME } from "@/lib/site";

export const alt = "Lucas Santiago — Desenvolvedor Front-End (Angular & React)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand palette (see src/app/globals.css).
const BG = "#f5f6fb";
const INK = "#1b1d2e";
const ACCENT = "#5b4ff0";
const MUTED = "#5e6178";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Decorative accent blob */}
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -160,
            width: 520,
            height: 520,
            borderRadius: "42% 58% 63% 37% / 45% 42% 58% 55%",
            background: "linear-gradient(135deg, #22b6f0, #5b4ff0 55%, #7c3aed)",
            opacity: 0.95,
          }}
        />

        {/* Top: availability chip */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: ACCENT,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            LS
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: INK }}>
            {AUTHOR_NAME}
          </div>
        </div>

        {/* Middle: headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: INK,
              maxWidth: 900,
            }}
          >
            Sistemas que eliminam trabalho manual e geram resultado.
          </div>
          <div style={{ fontSize: 30, color: MUTED, maxWidth: 820 }}>
            Desenvolvedor Front-End · Angular · React · TypeScript
          </div>
        </div>

        {/* Bottom: url */}
        <div style={{ fontSize: 26, fontWeight: 600, color: ACCENT }}>
          santicode.com.br
        </div>
      </div>
    ),
    { ...size },
  );
}
