import { ImageResponse } from "next/og";
import { oddRosePath } from "@/components/RoseCurve";
import { light } from "@/config/palette";

// iPhones use a PNG home-screen icon; this is the favicon's rose, enlarged.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
    <rect width="180" height="180" fill="${light.paper}"/>
    <path d="${oddRosePath(3, 90, 90, 62)}" fill="none" stroke="${light.pen}"
      stroke-width="12" stroke-linejoin="round"/>
  </svg>`;
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by next/og
    <img
      src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`}
      width={180}
      height={180}
      alt=""
    />,
    size,
  );
}
