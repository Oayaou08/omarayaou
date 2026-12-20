import { ImageResponse } from "next/og";

export const alt = "OMAR — Una historia humana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen Open Graph tipográfica: no usa fotografías, por lo que nunca suplanta a nadie. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "72px",
          background: "linear-gradient(160deg, #2a2621 0%, #11110f 70%)",
          color: "#f2eee6",
        }}
      >
        <div style={{ fontSize: 220, letterSpacing: "-0.02em", lineHeight: 0.9, fontFamily: "serif" }}>
          OMAR
        </div>
        <div style={{ marginTop: 28, fontSize: 38, color: "#d9cdb8", fontFamily: "serif" }}>
          Una historia humana. Una realidad que merece ser escuchada.
        </div>
        <div style={{ marginTop: 36, width: 120, height: 3, background: "#b08f6e" }} />
      </div>
    ),
    size,
  );
}
