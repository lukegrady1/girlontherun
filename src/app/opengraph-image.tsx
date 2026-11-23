import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/*
  Open Graph card, rendered at build time. Instrument Serif is
  fetched from Google Fonts; if that fails the card falls back to the
  default sans so a font outage never breaks a deploy.
*/
export const dynamic = "force-static";

export const alt = "GirlOnTheRun by tam.i.am — Girls run the world. Shrewsbury, NJ.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((r) => r.text());
    const url = css.match(/src: url\((https:[^)]+\.(?:ttf|woff))\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

function X({ size: s, color }: { size: number; color: string }) {
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" fill={color}>
      <path d="M22 14 L86 78 L78 86 L14 22 Z" />
      <path d="M78 14 L86 22 L22 86 L14 78 Z" />
      <path d="M2 2 L34 6 L6 34 Z" />
      <path d="M98 2 L94 34 L66 6 Z" />
      <path d="M2 98 L6 66 L34 94 Z" />
      <path d="M98 98 L66 94 L94 66 Z" />
    </svg>
  );
}

export default async function Image() {
  const font = await loadFont();
  const family = font ? "Instrument Serif" : "serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 64,
          background: "#3d0b17",
          color: "#f8f1ea",
          fontFamily: family,
          textAlign: "center",
        }}
      >
        <X size={56} color="#ecd0c8" />
        <div style={{ display: "flex", marginTop: 36, fontSize: 132, lineHeight: 1 }}>Girls run the world.</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 40, color: "#ecd0c8" }}>
          GirlOnTheRun · tam.i.am · Shrewsbury, NJ · since {site.since}
        </div>
      </div>
    ),
    {
      ...size,
      ...(font ? { fonts: [{ name: "Instrument Serif", data: font, weight: 400 as const, style: "normal" as const }] } : {}),
    },
  );
}
