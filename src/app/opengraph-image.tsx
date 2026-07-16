import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#F5F3EC",
          color: "#151A17",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#1F3D2E", marginBottom: 24 }}>
          EWX SUSTAINABILITY CONSULTING &amp; ADVISORY
        </div>
        <div style={{ fontSize: 64, lineHeight: 1.15, maxWidth: 950 }}>
          Compliance is the mandate. Execution is the practice.
        </div>
      </div>
    ),
    { ...size },
  );
}
