import { ImageResponse } from "next/og";
import { AUTHOR_NAME, OG_IMAGE } from "@/lib/site";

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

// Portfolio v3 palette (see src/app/globals.css).
const BG = "#f5f3ee";
const INK = "#17181a";
const MUTED = "#55574f";
const LIME = "#c8f53a";
const LIME_SOFT = "#e6f6b4";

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
          position: "relative",
        }}
      >
        {/* Lime glow, top right (as on the hero card). */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -180,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background: `radial-gradient(circle, ${LIME} 0%, rgba(200,245,58,0) 68%)`,
            opacity: 0.55,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: LIME_SOFT,
              color: "#3a4a12",
              padding: "10px 18px",
              borderRadius: 999,
              fontSize: 24,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#3d8b00" }} />
            Aceitando projetos
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 30, color: MUTED }}>{AUTHOR_NAME}</div>
          <div
            style={{
              fontSize: 70,
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              color: INK,
              maxWidth: 980,
            }}
          >
            Sistemas, landing pages e automações com IA, do Figma à produção.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: MUTED }}>
          <div>Tech Lead de front-end · React · Next.js · Angular</div>
          <div style={{ color: INK, fontWeight: 600 }}>santicode.com.br</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
