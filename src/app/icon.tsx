import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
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
          background: "#101216",
          border: "1px solid #2A313A",
          color: "#F2F3EE",
          fontWeight: 700,
          fontSize: 18,
          fontFamily: "sans-serif",
        }}
      >
        <span style={{ color: "#D7FF64" }}>V</span>
      </div>
    ),
    { ...size }
  );
}
