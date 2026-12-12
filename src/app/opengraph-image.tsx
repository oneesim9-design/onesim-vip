import { ImageResponse } from "next/og";

export const alt = "OneSIM VIP — Instant eSIM worldwide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f2f3f5",
          padding: "64px 72px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 8,
              background: "#d10f3f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            1
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: "#12141a", letterSpacing: "-0.02em" }}>
            OneSIM <span style={{ color: "#d10f3f", marginLeft: 8 }}>VIP</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 650,
              color: "#12141a",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              maxWidth: 900,
            }}
          >
            Land anywhere already connected.
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#5a6170", maxWidth: 780 }}>
            Instant travel eSIM worldwide · Europe · USA · Asia · Africa · Global plans
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {["Instant QR", "No roaming", "Keep your number"].map((label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  border: "1px solid #d5d8e0",
                  borderRadius: 6,
                  background: "#fff",
                  padding: "10px 18px",
                  color: "#12141a",
                  fontSize: 18,
                }}
              >
                {label}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", color: "#0b6e7a", fontSize: 22, fontWeight: 600 }}>onesim.vip</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
