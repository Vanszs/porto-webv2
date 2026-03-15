import { ImageResponse } from "next/og";

export const runtime = "edge";
export const contentType = "image/png";
export const size = {
  width: 1200,
  height: 630,
};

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
          background: "linear-gradient(135deg, #111318 0%, #1a1d23 100%)",
          color: "#f1f5f9",
          padding: "72px",
          fontFamily: "Inter, sans-serif",
          border: "1px solid #2c3135",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              fontSize: 26,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#4682b4",
              fontWeight: 700,
            }}
          >
            Portfolio
          </span>
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#94a3b8",
            }}
          >
            bevansatria.my.id
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 74,
              lineHeight: 1,
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "-0.03em",
            }}
          >
            Bevantyo Satria
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.2,
              color: "#cbd5e1",
              letterSpacing: "0.03em",
            }}
          >
            Full-Stack &amp; Machine Learning Engineer
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ width: 110, height: 2, background: "#4682b4" }} />
          <span
            style={{
              fontSize: 24,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#94a3b8",
            }}
          >
            Surabaya, Indonesia
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
