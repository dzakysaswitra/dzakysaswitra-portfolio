import { ImageResponse } from "next/og";

export const alt =
  "Dzaky Saswitra — Quantitative Risk, Statistical Modeling & Interactive Data Dashboards";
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
          padding: "56px 68px",
          backgroundColor: "#070b14",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(16,185,129,0.22), transparent 46%), radial-gradient(circle at 86% 86%, rgba(245,158,11,0.16), transparent 44%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Eyebrow Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(16, 185, 129, 0.35)",
              background: "rgba(16, 185, 129, 0.1)",
              color: "#34d399",
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            UNIVERSITAS DIPONEGORO | STATISTICS | GPA 3.90 / 4.00
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "#f8fafc",
            }}
          >
            <span>DZAKY</span>
            <span style={{ color: "#10b981" }}>.</span>
          </div>
        </div>

        {/* Center Main Brand */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
              backgroundImage: "linear-gradient(90deg, #10b981 0%, #34d399 45%, #f59e0b 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            DZAKY SASWITRA
          </div>
          <div
            style={{
              fontSize: 27,
              color: "#cbd5e1",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            Quantitative Risk Modeling, Zero-Leakage Credit ML Pipelines &amp;
            Interactive Decision Dashboards
          </div>
        </div>

        {/* Bottom Verified Highlights Strip */}
        <div
          style={{
            display: "flex",
            gap: 20,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
          }}
        >
          {[
            { k: "3RD PLACE", v: "Gelar Rasa 2026 | 667k AQMS Telemetry", accent: "#fbbf24" },
            { k: "INTERNSHIP", v: "KPPBC TMP Tanjung Emas | Treasury", accent: "#34d399" },
            { k: "CREDIT ML", v: "DSC LOGIKA UI | OOF KS 0.5270+", accent: "#34d399" },
          ].map((item) => (
            <div
              key={item.k}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                padding: "16px 20px",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(13, 21, 38, 0.85)",
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: item.accent,
                }}
              >
                {item.k}
              </span>
              <span style={{ fontSize: 17, color: "#e2e8f0", fontWeight: 600 }}>
                {item.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
