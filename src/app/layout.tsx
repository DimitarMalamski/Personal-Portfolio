import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import { Caveat, STIX_Two_Text } from "next/font/google";
import InkReveal from "@/components/InkReveal";
import "./globals.css";
import { SITE_URL } from "@/config/site";
import { dark, light } from "@/config/palette";

// The main typeface: a serif with a LaTeX feel (see docs/DESIGN_SYSTEM.md §2).
const stix = STIX_Two_Text({
  variable: "--font-stix",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Handwriting, used only for the notes scribbled in the margin.
const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "500",
});

const title = "Dimitar Malamski, software engineering student";
const description =
  "Software engineering student in Eindhoven: software that works, with a bit of style. Currently a Software Engineering Intern at Keenfinity.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s, Dimitar Malamski",
  },
  description,
  authors: [{ name: "Dimitar Malamski" }],
  creator: "Dimitar Malamski",
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Dimitar Malamski",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  metadataBase: new URL(SITE_URL),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: light.paper },
    { media: "(prefers-color-scheme: dark)", color: dark.paper },
  ],
};

// Runs before the first paint, so a saved light/dark choice never flashes.
// data-motion (no reduced-motion preference) lets things move: the hero's
// name rises and its graph draws with scroll, a project page's cover draws
// itself; without it (or without JavaScript) everything is simply shown.
// data-js shows controls that only work with JavaScript (the Email row's
// copy in §4).
const bootScript = `(function(){var d=document.documentElement;d.dataset.js="on";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.motion="on"})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className={`${stix.variable} ${caveat.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only rounded-sm bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <InkReveal />
      </body>
    </html>
  );
}
