import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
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
          border: "4px solid #222933",
        }}
      >
        <svg
          width="126"
          height="126"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M 8 12 H 27 L 54.5 67 H 84 V 84 H 44 Z" fill="#F2F3EE" />
          <path d="M 69 12 H 88 L 63 62 L 53.5 43 Z" fill="#D7FF64" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
