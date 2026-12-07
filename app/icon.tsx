import { ImageResponse } from "next/og";
import { tokens } from "@/lib/tokens";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

const c = tokens.color;

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: c.dusk, borderRadius: 12 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ width: 18, height: 12, background: c.amber }} />
          <div style={{ width: 18, height: 14, background: c.amber }} />
          <div style={{ width: 22, height: 14, marginLeft: -2, background: c.sand }} />
        </div>
      </div>
    ),
    size,
  );
}
