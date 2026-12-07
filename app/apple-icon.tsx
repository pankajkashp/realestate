import { ImageResponse } from "next/og";
import { tokens } from "@/lib/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const c = tokens.color;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: c.dusk, borderRadius: 0 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ width: 50, height: 34, background: c.amber }} />
          <div style={{ width: 50, height: 40, background: c.amber }} />
          <div style={{ width: 62, height: 40, marginLeft: -6, background: c.sand }} />
        </div>
      </div>
    ),
    size,
  );
}
