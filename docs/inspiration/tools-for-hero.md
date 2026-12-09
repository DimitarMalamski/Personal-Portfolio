# Tools for an interactive hero

What people use for generative, mathematical or animated first screens,
and whether each fits this site. Written December 2026 for the hero
brief ("striking in the first 5 seconds, still a notebook").

**Our constraints:** Lighthouse performance ≥ 0.9 on mobile, LCP ≤ 2.5s,
CLS ≤ 0.1, TBT warn at 300ms (`lighthouserc.json`); reduced motion means
nothing animates; without JavaScript everything shows in its final
state; colours only from tokens (read with `getComputedStyle`, as
`Hero.tsx` already does); Next.js 16.1 with React 19.2.

**Sizes** are minified + gzipped, from bundlephobia (December 2026), for
the whole package; tree-shaking can lower some. **React 19** from each
package's `peerDependencies` on npm.

**Already installed but unused in `src/`:** `gsap` and `framer-motion`.
Either use one of them for the hero or remove both; they cost nothing
until imported.

## Summary

| Tool | Good for | Size (gz) | React 19 / Next 16 | Fit here |
|---|---|---|---|---|
| Plain SVG + CSS (stroke-dashoffset, masks, `clip-path`, scroll-driven animations) | Pen lines that draw themselves, letters rising, reveals | 0 KB | Yes, server-rendered | **Best.** Already how `InkReveal` and the covers work |
| Canvas 2D, own code | Epicycles, a curve that follows the cursor, drawing input | 0 KB | Yes (client component) | **Best** for anything live; today's hero |
| GSAP (+ ScrollTrigger, SplitText) | Timelines, scroll-linked pin/scale, letter splits | 27 KB core (+ plugins) | Yes, `@gsap/react` for `useGSAP` | Good if a scroll-linked sequence needs control CSS lacks; installed |
| Motion (framer-motion) | React-state animations, layout transitions, `useScroll` | 69 KB (`motion` 15), less with `LazyMotion` | Yes | OK; heavier than needed for a hero |
| Rough.js | Sketchy, hand-drawn shapes | 9 KB | Yes (DOM/canvas) | Small, but our ink is precise pen, not crayon |
| Vivus | SVG drawing animation | 4 KB | Yes | Not needed: CSS does the same |
| D3 (d3-shape, d3-scale only) | Paths from data, scales, axes | 91 KB full; a few KB per module | Yes | Fine for one plotted curve, modules only |
| function-plot | Quick y = f(x) plots with zoom | 47 KB | Not React-specific | No: looks like a calculator |
| Mafs | Interactive React math plots with draggable points | 93 KB | Yes (`react >=18`) | Idea yes, library no: last release March 2025 |
| JSXGraph | Full interactive geometry (constructions, sliders) | 253 KB | Not React-specific | Too heavy for a hero; good for a proof page |
| Desmos API | An embedded graphing calculator | Loaded from Desmos | Script embed | No: their look, their key, their load |
| Chart.js | Business charts (bars, lines) | 72 KB | Wrapper `react-chartjs-2` | No: data charts, not math curves |
| p5.js | Generative sketches, quick prototyping | 326 KB | Not React-specific | Prototype only, never in production here |
| canvas-sketch | Generative-art workflow, exports for plotters/prints | 17 KB | Not a site library | For making assets (e.g. an SVG to plot), not for the page |
| Paper.js | Vector scene graph, Bézier editing, hit-testing | 119 KB | Not React-specific | No: our curves are simple |
| OGL | Minimal WebGL (shaders, meshes) | 33 KB | Yes (client) | Only if we go GPU; smallest way there |
| Raw WebGL + GLSL | Shader backgrounds, fields, millions of points | ~0 KB + own code | Yes (client) | Possible for a subtle paper effect; hard to keep quiet and accessible |
| Three.js | 3D scenes | 181 KB | Yes | No: 3D is not the notebook |
| React Three Fiber | Three.js in React | 56 KB + Three.js | Yes, `react >=19 <19.4` | No: same as Three.js |
| MathBox | 3D math diagrams on Three.js | 124 KB + Three.js | Old (2.3.2-rc1) | No |
| Rive | Designer-made interactive vector animations with state machines | 93 KB + WASM runtime | Yes | No: made in an editor, not drawn by math |
| Lottie (lottie-web / dotLottie) | After Effects animations exported as JSON | 75 KB | Yes | No: same reason |
| Spline | 3D scenes made in an editor | 288 KB runtime + scene | Yes (`next >=14.2`) | No: heavy, 3D, LCP risk |
| Lenis | Smooth (inertial) scrolling | 6 KB | Yes | No: our system forbids scroll-jacking |

## Notes per group

### "Graph.js or something like that"

There is no well-known library called Graph.js. The likely candidates:

- **Chart.js**: the most common name people half-remember, but it makes
  dashboards (bars, lines, pies), not mathematical curves.
- **JSXGraph**: interactive geometry and function graphs with sliders and
  draggable points, used in teaching. Probably what he means by "a graph
  you can play with". Heavy (253 KB) but powerful; better on a proof page
  than in the hero.
- **Mafs**: the modern React take on the same idea (see
  [mafs-live-plot-hero.md](mafs-live-plot-hero.md)); its look (serif title,
  thin curve, draggable dots) is close to our notebook.
- **function-plot** (D3-based) and the **Desmos API** for quick plots.

For one curve with one handle, all of these are more than we need: an SVG
path computed from the formula plus a styled `<input type="range">` does
it in a few KB, server-renders its default state, and uses tokens
directly.

### Animation (GSAP, Motion, CSS)

- **CSS first.** Letters rising from a mask, a `clip-path` reveal, a pen
  line drawing itself (`stroke-dashoffset`), graph paper fading in row by
  row: all CSS, all off under `prefers-reduced-motion` and when
  `html[data-motion]` is missing. **Scroll-driven animations**
  (`animation-timeline: view()` / `scroll()`) run off the main thread in
  Chrome and Edge and in Safari 26+; elsewhere the element simply shows
  in its final state, which is our no-motion fallback anyway.
- **GSAP** is the standard on award sites (the reference
  [aiivanov.dev](aiivanov-typographic-hero.md) uses GSAP, ScrollTrigger,
  SplitText and Lenis). All its plugins, SplitText included, are free.
  Use `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`
  so nothing is created when motion is reduced. Worth it only for a
  pinned, multi-step scroll sequence.
- **Motion** suits React state changes (a toggle, a layout change); for a
  one-time hero it adds weight GSAP or CSS do not.

### Drawing and math (canvas, SVG, D3)

- The current hero is **Canvas 2D + our own Fourier code** with a static
  SVG of the final line underneath. That pattern (SVG = no-JS, reduced
  motion, print; canvas = the live part) is the right one to keep for any
  new idea.
- **D3** is useful only as `d3-shape` (curve interpolation) or
  `d3-scale`; avoid the full bundle.
- **Rough.js** gives a crayon look; our hand is a precise pen, so it
  would clash with STIX and the hairlines.

### GPU (shaders, OGL, Three.js, R3F)

- Shaders can do things 2D cannot (a field of thousands of tiny pen
  marks that bend around the cursor), but the cost is real: a WebGL
  context on load, main-thread work on phones, harder fallbacks, and the
  look drifts toward "tech demo". If ever needed, **OGL** (33 KB) or raw
  WebGL, loaded after the page is interactive, only on wide screens.
- **Three.js / R3F / Spline / MathBox**: 3D is outside the concept.

### Designer tools (Rive, Lottie, Spline)

Made in an editor, played back as files. Our concept is that the drawing
is computed ("drawn by math"), so they contradict the idea even when they
look good.

## Rules for whatever we pick

1. The name, tagline and buttons are server-rendered text, readable at
   first paint. LCP must be text or the static SVG, never a canvas,
   video or WebGL frame.
2. Any library for the hero is loaded with `next/dynamic` (or a
   dynamic `import()`) after hydration, on wide screens only, and only
   when `prefers-reduced-motion: no-preference`.
3. Colours are read from the tokens at draw time, so dark and light mode
   follow without code changes.
4. Interaction has a keyboard path (a native range or button) and a
   text description; decorative canvases are `aria-hidden`.
5. Motion plays once and rests; a Replay control brings it back.
