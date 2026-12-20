import { ImageResponse } from "next/og";

export const alt = "Vinslab Teknologi Indonesia — Engineering Possibilities. Building What’s Next.";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px",
          background: "#101216",
          color: "#F2F3EE",
          fontFamily: "sans-serif",
          border: "1px solid #1C2229",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.2em",
            color: "#8C9BAA",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg
              width="38"
              height="38"
              viewBox="0 0 96 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M 8 12 H 27 L 54.5 67 H 84 V 84 H 44 Z" fill="#F2F3EE" />
              <path d="M 69 12 H 88 L 63 62 L 53.5 43 Z" fill="#D7FF64" />
            </svg>
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
              <span style={{ color: "#F2F3EE", fontWeight: 700, fontSize: 22, letterSpacing: "0.14em" }}>
                VINSLAB
              </span>
              <span style={{ color: "#8C9BAA", fontSize: 11, letterSpacing: "0.22em", marginTop: 3 }}>
                TEKNOLOGI INDONESIA
              </span>
            </span>
          </span>
          <span>vinslab.my.id</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.22em",
              color: "#D7FF64",
            }}
          >
            DIGITAL TECHNOLOGY & ENGINEERING
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Engineering Possibilities.</span>
            <span>Building What’s Next.</span>
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#8C9BAA",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            Vinslab Teknologi Indonesia — Turning complex business challenges into intelligent digital solutions.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(242, 243, 238, 0.14)",
            paddingTop: 24,
            fontSize: 18,
            color: "#8C9BAA",
          }}
        >
          <span>Software Engineering · Enterprise Systems · AI · Cloud</span>
          <span style={{ color: "#D7FF64" }}>vinslab.my.id</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
