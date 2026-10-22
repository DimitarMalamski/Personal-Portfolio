import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import { Geist, Geist_Mono, STIX_Two_Text } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Serif with a LaTeX feel, used for the "math paper" parts of the site.
const stix = STIX_Two_Text({
  variable: "--font-stix",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const title = "Dimitar Malamski · Software engineering student";
const description =
  "Software engineering student in Eindhoven who builds software where art meets math. Currently a Software Engineering Intern at Keenfinity.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s · Dimitar Malamski",
  },
  description,
  authors: [{ name: "Dimitar Malamski" }],
  creator: "Dimitar Malamski",
  openGraph: {
    title,
    description,
    url: "https://dimitarmalamski.com",
    siteName: "Dimitar Malamski",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  metadataBase: new URL("https://dimitarmalamski.com"),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#161513" },
  ],
};

// Runs before the first paint, so a saved light/dark choice never flashes and
// the hero text is hidden only when the drawing intro will really play
// (wide screen, no reduced-motion preference).
const bootScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}if(innerWidth>=768&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="play"})()`;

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
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${stix.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
