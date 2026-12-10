/*
 * Screenshots for reviewing a change by eye (used by the visual-critic
 * agent, handy for people too). Starts the production build, photographs the
 * given pages on a laptop and a phone, in light and dark mode, and saves
 * them to .shots/ (not committed).
 *
 *   npm run build
 *   npm run shots -- / /proofs/runway /system
 *
 * Options: --motion (let animations play; default is reduced motion, which
 * shows every page in its final state), --viewport-only (no full page).
 */

import { spawn, spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const PORT = 3250;
const BASE = `http://localhost:${PORT}`;
const OUT = ".shots";

const args = process.argv.slice(2);
const motion = args.includes("--motion");
const fullPage = !args.includes("--viewport-only");
// Git Bash on Windows rewrites "/system" into "C:/Program Files/Git/system";
// undo that, and accept paths without the leading slash too.
const paths = args
  .filter((a) => !a.startsWith("--"))
  .map((a) => a.replace(/^[A-Za-z]:\/.*?\/Git(?=\/|$)/, "") || "/")
  .map((a) => (a.startsWith("/") ? a : `/${a}`));
if (paths.length === 0) paths.push("/");

const SIZES = [
  { name: "laptop", viewport: { width: 1280, height: 800 } },
  {
    name: "phone",
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  },
];
const THEMES = ["light", "dark"];

function startServer() {
  return new Promise((resolve, reject) => {
    const server = spawn("npm", ["run", "start", "--", "-p", String(PORT)], {
      shell: true,
      stdio: ["ignore", "pipe", "pipe"],
    });
    const timer = setTimeout(
      () => reject(new Error("server did not start; run npm run build first")),
      60_000,
    );
    let log = "";
    server.stderr.on("data", (d) => (log += d));
    server.stdout.on("data", (d) => {
      log += d;
      if (String(d).includes("Ready")) {
        clearTimeout(timer);
        resolve(server);
      }
    });
    server.on("exit", (code) =>
      reject(
        new Error(`server exited (${code}); run npm run build first\n${log}`),
      ),
    );
  });
}

function stop(server) {
  // Wait until the server is gone, so no stray server keeps the port.
  if (process.platform === "win32")
    spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"]);
  else server.kill();
}

const name = (p) =>
  p === "/" ? "home" : p.replace(/^\//, "").replace(/[^\w-]+/g, "-");

const server = await startServer();
const browser = await chromium.launch();
const saved = [];
try {
  await mkdir(OUT, { recursive: true });
  for (const size of SIZES) {
    for (const theme of THEMES) {
      const context = await browser.newContext({
        ...size,
        colorScheme: theme,
        reducedMotion: motion ? "no-preference" : "reduce",
      });
      const page = await context.newPage();
      for (const p of paths) {
        await page.goto(BASE + p, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        if (motion) await page.waitForTimeout(4000);
        const file = `${OUT}/${name(p)}-${size.name}-${theme}.png`;
        await page.screenshot({ path: file, fullPage });
        saved.push(file);
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
  stop(server);
}
console.log(saved.join("\n"));
