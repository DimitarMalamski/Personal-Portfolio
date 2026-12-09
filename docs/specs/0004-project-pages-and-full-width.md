# 0004. A page for every project, and a full-width page

- **Status:** approved by Dimitar (December 4, 2026), from the clickable
  mockup of the CareerPath page ("yess, this is what I am talking about",
  then "yes" to building all of it).
- **Pages:** home (§2), `/proofs/[slug]` (every project, lemmas included),
  the layout of every page, `/system`, `DESIGN_SYSTEM.md`.
- **Mockup:** `C:\Users\Lenovo\AppData\Local\Temp\claude\s\736069203904\scratchpad\mock\project-page.html`
  (served at http://localhost:3210/project-page.html while the mockup
  server runs). Its diagram positions are rough; the layout and behaviour
  are what was approved.

## Goal

The home page shows the projects once, as plates; a visitor who wants more
opens a project and gets a full page: real screenshots, a diagram of how it
is built, and the proof. The page uses the whole width of the screen.

## Design

### Part A: layout and routes

1. **Full width.** On every page, from `lg` up, the content is no longer a
   centred column: it starts near the left edge. The margin column (section
   numbers, statement labels) is narrow, about 104 px, then the red margin
   line, then a 24 px gap, then the content, with a 32 px gutter at the
   window's left and right. Reading text keeps a comfortable measure
   (about 40 rem for body text, up to about 56 rem for a title block);
   figures, galleries, diagrams and the plate strip may use the full width
   to the right gutter. Margin notes and hand notes sit in the space to the
   right of the text. Below `lg`: as today (no hanging labels). The hero
   and front matter follow the same left edge.
2. **Home §2:** only the intro sentence, the plate strip and its caption.
   The theorem and lemma statements below the strip are removed from the
   home page. Each plate now links to its project page `/proofs/<slug>`
   (not to `#theorem-<slug>`). Update every link on the site that pointed
   at `#theorem-<slug>` (CameFrom, §3 "Counts toward", previews, the
   sitemap, tests) to the project page. The Figure 1 caption becomes
   "…select a plate to open its project."
3. **Every project gets a page**, lemmas included (Blooms & Bakes,
   Eventflow, Dropout Predictor, Nanko), at `/proofs/<slug>`, in the
   sitemap. Statement numbers stay as they are (Theorem 2.3, Lemma 2.6…).

### Part B: the project page

Top to bottom, as in the mockup:

1. "← All projects" (to `/#projects`).
2. Title block: the statement label in the margin ("Theorem 2.3"), the
   title (display size), the theorem in italics, then one meta line:
   category, where it came from, period, stack.
3. **Lead screenshot**, full content width, drawn in pen ink like the
   plates (same `--shot-*` treatment); on hover or focus it shows in its
   real colours, with a small hand tag "hover for colour" that fades. On
   touch: a tap toggles colour. Caption "Figure 1. …".
4. **Proof**: the existing proof text for that project (ProofBody and
   friends), unchanged in substance.
5. **Architecture diagram** ("Figure 2. How it is built"): a new component
   `BuildDiagram`, an SVG in the notebook style: boxes with `--pen`
   hairlines, things outside the project (databases, OpenAI, the
   frontend's user) with dashed `--graphite` lines, arrows in
   `--graphite`. Pointing at (or focusing) a part lights it in `--margin`
   and its direct connections, and fades the rest. The lines draw
   themselves once when scrolled into view (InkReveal), instantly with
   reduced motion. A hand note beside it on wide screens: "point at a part
   / to see what it talks to". Each part is focusable and named for screen
   readers; the figure has a text description.
6. Project-specific figures where the facts support them (below).
7. **Gallery**: the remaining screenshots in a row (up to 4 per row, ink
   treatment, colour on hover), "Figure n. …".
8. At the end: the project's links (live, code) and "Next project →" /
   "← Previous project" in plate order.

### What each page shows (facts only)

Every diagram part and label must come from `docs/FACTS.md` or from the
project's own code/repo, which the builder reads. Facts taken from code are
added to FACTS.md with status **sourced** and the file they came from, and
listed in the final report so Dimitar can confirm them.

| Project | Lead screenshot / gallery | Diagram | Extra figure |
|---|---|---|---|
| CareerPath | `public/projects/careerpath/` (jobs page lead; home, dashboard, profile) | Hexagonal: domain (model, 5 ports) in the middle, application services around it, adapters outside: REST API (Job, Profile controllers) ← Angular frontend; JWT security; JPA adapter → PostgreSQL; AI adapter → OpenAI; WebSocket. Source: `D:\Fontys\Year 2\Semester 3\Individual project\CareerPath\careerpath\backend\src\main\java\com\careerpath` | Test pyramid: unit, integration (Testcontainers), end-to-end (Playwright); 80%+ coverage; GitLab CI with SonarQube and Trivy; Docker |
| Eventflow | `public/projects/eventflow/` (calendar lead; index, personal calendar, create event, inbox, reminders) | Clean architecture layers from the solution's projects: Eventflow (ASP.NET MVC web), ViewModels, DTOs, Application, Domain, Infrastructure (SQL Server via Entity Framework), Tests. Source: `D:\Fontys\Year 1\Semester 2\Individual project\Individual project - Codebase` (read the .csproj references for the real arrows) | none |
| Runway AI Stylist | `public/plates/runway.webp` (live site) | Flow: upload a garment → garment type and style models (MobileNetV3 for style) → CLIP ranking → outfit suggestions; frontend on Vercel, backend on Hugging Face. Source: FACTS + the GitHub repo (`gh`) | the existing accuracy chart stays |
| AI log diagnostics | none (confidential) | Flow from FACTS only: log files → identifiers masked → document search (ranked by product line, document type, software version) → LLM → every claim checked in code against a cited log line → plain-English root-cause report. No internal names. | none |
| Nanko | none (private client app) | From FACTS: React Native / Expo app (TypeScript) → server; paid chat locked on the server, not only in the app; 165 tests and CI. | none |
| Student Dropout Predictor | none | From FACTS: student data → sensitive features left out → model → decision threshold 0.3 → at-risk students. | the three numbers as large figures: 89.7% accuracy, F1 0.86, 91% of at-risk students caught |
| SOFFT Dashboard | none (client data) | From FACTS: React → Spring Boot → MySQL; his parts marked: Sales and Offers pages, Overview filters, GEO heatmap; Scrum Master in a team of six | none |
| Blooms & Bakes | none | C# / ASP.NET web application (FACTS); if the GitHub repo shows its structure clearly, a small diagram from it, else no diagram | none |

A project with no screenshot starts with its rose, large, in place of the
lead screenshot.

## States

- **Laptop (1280px) / wide (1440px+):** as the mockup; diagram full width.
- **Phone (375px):** single column, no margin labels; diagram scales down
  and stays readable (or switches to a vertical stack); gallery one per
  row; tap toggles colour.
- **Light and dark:** tokens only.
- **Reduced motion:** no draw-in, no fades.
- **Without JavaScript:** diagram static and fully visible; images in ink
  (no colour toggle); all links work.
- **Keyboard and screen reader:** diagram parts focusable, each with a
  name; figures captioned; the gallery images have alt text "Screenshot
  of <page> in <project>".
- **Print:** images in real colour, diagram static, no hand notes.

## Text

New sentences are the captions and hand notes named above and the meta
lines (from FACTS). Anything else comes from FACTS.md or existing data.

## Acceptance criteria

1. Home §2 shows only the plates; each plate opens its project page.
2. All 8 projects have a page with the parts above; nothing links to a
   removed `#theorem-…` anchor.
3. Every diagram label is traceable to FACTS.md (new ones added as
   **sourced** with their file).
4. Full-width layout on every page from `lg`; body text measure no longer
   than about 40 rem.
5. `npm run check` and `npm run lighthouse` pass; win32 baselines updated
   on purpose; tests cover the new pages (pages spec: every project page
   loads without errors or sideways scroll).
6. `BuildDiagram` (and any other new component) in `DESIGN_SYSTEM.md` §5
   with an example on `/system`.
