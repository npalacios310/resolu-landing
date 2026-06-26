import { ImageResponse } from "next/og";

export const alt = "Resolu — La IA que cierra mientras tu equipo duerme";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px",
          background:
            "radial-gradient(900px 600px at 80% -10%, #2a1d6b 0%, #0d0c1a 55%, #08070f 100%)",
          color: "#f4f4fb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 13,
              background: "linear-gradient(135deg, #6366F1, #7C3AED)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 16, height: 16, borderRadius: 5, background: "#fff" }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -1 }}>resolu</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -3,
              maxWidth: 1010,
              background: "linear-gradient(92deg, #f4f4fb 55%, #b69bff 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            La IA que cierra mientras tu equipo duerme.
          </div>
          <div style={{ fontSize: 30, color: "#a9a8c6", maxWidth: 880, lineHeight: 1.4 }}>
            Agentes IA que captan, califican, agendan y cierran por WhatsApp e Instagram.
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["WhatsApp", "Instagram", "Embudo en vivo", "24/7"].map((t) => (
            <div
              key={t}
              style={{
                fontSize: 22,
                color: "#c9c8e6",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.14)",
                background: "rgba(255,255,255,0.05)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
