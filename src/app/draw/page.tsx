import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DrawPad from "./DrawPad";

export const metadata: Metadata = {
  title: "Draw the hero",
  robots: { index: false, follow: false },
};

// A local tool for recording the hero drawing. It only exists while running
// `npm run dev`; the live site returns 404 here.
export default function DrawPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <DrawPad />;
}
