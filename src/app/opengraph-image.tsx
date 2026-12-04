import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { heroPathD } from "@/lib/heroPath";

/*
 * The picture shown when the site is shared (LinkedIn, WhatsApp, Slack…):
 * the hero drawing on squared notebook paper, the red margin line, and the
 * name in STIX. It is generated at build time, so a new drawing from /draw
 * shows up here automatically.
 */

export const alt = `${profile.name}: ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#1a2238";
const GRAPHITE = "#5d6472";
const PEN = "#2a4bb0";
const PAPER = "#fbfbf8";
const MARGIN = "#c73a3a";

type Font = {
  name: string;
  data: ArrayBuffer;
  style: "normal" | "italic";
  weight: 400;
};

/**
 * STIX Two Text from Google Fonts, cut down to the characters used. If the
 * download fails the image still renders, in the default font.
 */
async function loadFonts(text: string): Promise<Font[]> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=STIX+Two+Text:ital@0;1&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    // Read each @font-face's own style; Google doesn't list them in a fixed order.
    const faces = [
      ...css.matchAll(
        /font-style: (normal|italic);[^}]*?src: url\((.+?)\) format\('(?:opentype|truetype)'\)/g,
      ),
    ];
    return await Promise.all(
      faces.map(async ([, style, url]) => ({
        name: "STIX",
        data: await fetch(url).then((r) => r.arrayBuffer()),
        style: style as Font["style"],
        weight: 400 as const,
      })),
    );
  } catch {
    return [];
  }
}

export default async function OpenGraphImage() {
  const drawing = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1.25 -1.25 2.5 2.5">
    <defs>
      <pattern id="grid" width="0.125" height="0.125" patternUnits="userSpaceOnUse">
        <path d="M0.125 0H0V0.125" fill="none" stroke="${PEN}" stroke-opacity="0.12" stroke-width="0.006"/>
      </pattern>
    </defs>
    <rect x="-1.25" y="-1.25" width="2.5" height="2.5" fill="url(#grid)"/>
    <path d="${heroPathD()}" fill="none" stroke="${PEN}" stroke-width="0.022"
      stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  const text = `${profile.name}${profile.tagline}${profile.role}dimitarmalamski.com`;
  const fonts = await loadFonts(text);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PAPER,
          fontFamily: fonts.length ? "STIX" : undefined,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by next/og */}
        <img
          src={`data:image/svg+xml;base64,${Buffer.from(drawing).toString("base64")}`}
          width={560}
          height={630}
          alt=""
          style={{ objectFit: "cover" }}
        />
        <div
          style={{ width: 3, height: "100%", background: MARGIN, opacity: 0.55 }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 64px",
            flex: 1,
          }}
        >
          <div style={{ fontSize: 76, color: INK, lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 38,
              fontStyle: "italic",
              color: INK,
              lineHeight: 1.25,
            }}
          >
            {profile.tagline}
          </div>
          <div style={{ marginTop: 24, fontSize: 28, color: GRAPHITE }}>
            {profile.role}
          </div>
          <div style={{ marginTop: 56, fontSize: 26, color: PEN }}>
            dimitarmalamski.com
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
