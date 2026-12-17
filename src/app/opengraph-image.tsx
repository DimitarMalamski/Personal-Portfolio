import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { SITE_HOST } from "@/config/site";
import { dark } from "@/config/palette";

/*
 * The picture shown when the site is shared (LinkedIn, WhatsApp, Slack…):
 * the hero's first screen in dark mode. The big name in STIX on its red
 * rule, the tagline in italics below, on squared notebook paper, and the
 * address at the foot. Apps keep an old copy for a while; LinkedIn's Post
 * Inspector fetches a new one.
 */

export const alt = `${profile.name}: ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const { ink: INK, graphite: GRAPHITE, paper: PAPER, margin: MARGIN } = dark;
/** The squared paper's lines, as --grid in styles/base.css (dark). */
const GRID = "rgba(236, 239, 233, 0.06)";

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
  const text = `${profile.name}${profile.tagline}${SITE_HOST}`;
  const fonts = await loadFonts(text);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 110px",
        background: PAPER,
        backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`,
        backgroundSize: "30px 30px",
        fontFamily: fonts.length ? "STIX" : undefined,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 124,
          whiteSpace: "nowrap",
          lineHeight: 0.95,
          letterSpacing: "-0.02em",
          color: INK,
          paddingBottom: 10,
          borderBottom: `3px solid ${MARGIN}`,
        }}
      >
        {profile.name}
      </div>
      <div
        style={{
          marginTop: 34,
          fontSize: 50,
          fontStyle: "italic",
          color: GRAPHITE,
        }}
      >
        {profile.tagline}
      </div>
      <div
        style={{
          position: "absolute",
          left: 110,
          bottom: 56,
          fontSize: 28,
          color: GRAPHITE,
        }}
      >
        {SITE_HOST}
      </div>
    </div>,
    { ...size, fonts },
  );
}
