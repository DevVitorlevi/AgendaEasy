import { ImageResponse } from "next/og";

export const alt = "AgendaEasy — Reservas online simples";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BRAND = "#4338ca";
const ON_BRAND = "#f8f8ff";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: BRAND,
        color: ON_BRAND,
      }}
    >
      <div style={{ display: "flex", fontSize: 112, fontWeight: 700 }}>
        AgendaEasy
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 28,
          fontSize: 44,
          lineHeight: 1.3,
          maxWidth: 900,
          opacity: 0.9,
        }}
      >
        Encontre um serviço, escolha o horário e reserve online, sem criar
        conta.
      </div>
    </div>,
    { ...size },
  );
}
