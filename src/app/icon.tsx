import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070b14",
          borderRadius: 7,
          border: "1.5px solid rgba(16, 185, 129, 0.45)",
          fontFamily: "sans-serif",
          fontWeight: 800,
          fontSize: 17,
          letterSpacing: "-0.06em",
          color: "#f8fafc",
        }}
      >
        <span>D</span>
        <span style={{ color: "#10b981", marginLeft: 1 }}>.</span>
      </div>
    ),
    { ...size },
  );
}
