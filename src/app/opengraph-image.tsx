import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori can't read CSS variables, so the three tokens it needs are repeated here (DESIGN.md §2).
const sand = "#ECE5D5";
const ink = "#26261C";
const olive = "#56663A";

export default async function OpenGraphImage() {
  // Fraunces 300, lowercase latin subset (the name is lowercase by design).
  const fraunces = await readFile(join(process.cwd(), "src/assets/fraunces-300.ttf"));
  const [first, ...rest] = site.name.split(" ");

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 88, background: sand }}>
        <svg width="88" height="88" viewBox="0 0 44 44">
          <path d="M4 40A36 36 0 0 1 40 4" fill="none" stroke={olive} strokeWidth="1.5" />
          <path d="M16 40A24 24 0 0 1 40 16" fill="none" stroke={olive} strokeWidth="1.5" />
          <circle cx="40" cy="40" r="3" fill={olive} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Fraunces", fontWeight: 300, fontSize: 132, lineHeight: 1.02, letterSpacing: "-0.01em", color: ink }}>
          <span>{first}</span>
          <span>{rest.join(" ")}</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fraunces", data: fraunces, weight: 300, style: "normal" }] },
  );
}
