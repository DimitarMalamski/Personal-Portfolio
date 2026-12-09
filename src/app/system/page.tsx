import type { Metadata } from "next";
import Link from "next/link";
import BigName from "@/components/BigName";
import BuildDiagram from "@/components/BuildDiagram";
import CitePreview from "@/components/CitePreview";
import Footer from "@/components/Footer";
import FrontMatter from "@/components/FrontMatter";
import GoldenSpiral, { type SpiralSquare } from "@/components/GoldenSpiral";
import InkShot from "@/components/InkShot";
import MarginDoodle from "@/components/MarginDoodle";
import MarginNote from "@/components/MarginNote";
import Marked from "@/components/Marked";
import { ResultGraph, type GraphNode } from "@/components/LemmaGraph";
import { NotebookColumn, Qed, Statement } from "@/components/Paper";
import PaperPlane from "@/components/PaperPlane";
import PathGraph from "@/components/PathGraph";
import PlateStrip, { type PlateProject } from "@/components/PlateStrip";
import ProjectCover from "@/components/ProjectCover";
import ProofChart from "@/components/ProofChart";
import ProofSteps from "@/components/ProofSteps";
import ReferenceRows, { type Reference } from "@/components/ReferenceRows";
import { rosePath } from "@/components/RoseCurve";
import TokenSwatches from "@/components/TokenSwatches";
import type { Diagram } from "@/data/builds";
import type { PathEvent } from "@/data/path";
import { numberedProjects, projects } from "@/data/projects";

/*
 * The living style guide: every token and building block of the design
 * system, rendered with the real components. The rules themselves are in
 * docs/DESIGN_SYSTEM.md; this page shows them. Example text is neutral on
 * purpose: no facts appear here that aren't elsewhere on the site.
 *
 * Public but not indexed and not linked from the navigation: a small
 * appendix for curious engineers.
 */

export const metadata: Metadata = {
  title: "Notation and conventions",
  description: "The design system behind this site: tokens, type and building blocks.",
  robots: { index: false, follow: true },
};

const SCALE = [13, 15, 19, 23, 30, 46, 60];

/** "Title on a rule" in BigName's type is this many em wide (measured).
 * BigName suits text without descenders: the rule would cross them. */
const NAME_K = 5.845;

// Neutral example squares for the golden spiral: four done, one now,
// three still to come.
const SPIRAL: SpiralSquare[] = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
  number: n,
  name: n > 1 && n < 6 ? "A named one" : undefined,
  dates: n < 6 ? "Month – Month" : undefined,
  projects: n > 1 && n < 6 ? ["A project"] : [],
  state: n < 5 ? "done" : n === 5 ? "now" : "later",
}));

// A neutral example path: plain events, one linked, one with two links,
// and one still to come after "now".
const PATH: PathEvent[] = [
  { id: "example-start", at: 2001.5, title: "A start", note: "the first step" },
  { id: "example-result", at: 2003.3, title: "A result", note: "links to its page", href: "#path-graph-example" },
  { id: "example-school", at: 2004.7, title: "A school", note: "a month and year" },
  {
    id: "example-term",
    at: 2005.9,
    title: "A term",
    note: "two results:",
    links: [
      { text: "one", href: "#path-graph-example" },
      { text: "two", href: "#path-graph-example" },
    ],
  },
  { id: "example-goal", at: 2007.5, title: "The goal", note: "still to come" },
];

// Neutral example references: one row of each icon, the quick one third.
const REFS: Reference[] = [
  { label: "Code", title: "Example source code", text: "example.org/code", href: "#references-example", icon: "code" },
  { label: "Profile", title: "An example profile", text: "example.org/profile", href: "#references-example", icon: "person" },
  { label: "Email", title: "Email", note: "the fastest way", text: "name@example.org", href: "mailto:name@example.org" },
  { label: "PDF", title: "An example document", text: "open the PDF", href: "#references-example", icon: "page" },
];

const MARKS = [
  { syntax: "==text==", text: "A key result gets ==a highlighter stroke==." },
  { syntax: "((text))", text: "One standout figure is ((circled in red pen))." },
  { syntax: "~~text~~", text: "Something replaced is ~~struck through~~." },
  { syntax: "__text__", text: "A phrase to stress gets __a wavy underline__." },
];

/* A neutral example of the time-ordered graph: one of each kind of node. */
const GROUP = {
  name: "Part 1",
  detail: "A group",
  // Its brace, under the results it groups.
  from: 2005.2,
  to: 2005.55,
  brace: true,
};

const GRAPH: GraphNode[] = [
  {
    id: "example-axiom",
    kind: "Axiom",
    number: "N.7",
    title: "A starting point",
    href: "#figures",
    uses: [],
    start: 2001,
    when: "2001",
  },
  {
    id: "example-lemma",
    kind: "Lemma",
    number: "N.8",
    title: "A small result",
    href: "#figures",
    uses: ["example-axiom"],
    // Late enough that its group's brace shows at the newest end.
    start: 2005.25,
    when: "Apr 2005",
    group: GROUP,
  },
  {
    id: "example-theorem",
    kind: "Theorem",
    number: "N.9",
    title: "A main result",
    href: "#figures",
    uses: ["example-axiom"],
    start: 2005.5,
    when: "Jul 2005",
    group: GROUP,
  },
  {
    id: "example-problem",
    kind: "Problem",
    number: "N.10",
    title: "Still to do",
    href: "#figures",
    uses: ["example-theorem"],
    start: 2005.75,
    when: "expected Oct 2005",
  },
  {
    id: "example-conjecture",
    kind: "Conjecture",
    number: "N.11",
    title: "A hope",
    href: "#figures",
    uses: ["example-problem"],
    when: "a plan",
  },
];

const GRAPH_LANES = {
  "example-axiom": 0,
  "example-lemma": 1,
  "example-theorem": 0,
  "example-problem": 1,
  "example-conjecture": 0,
};

const link =
  "underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink";

function Part({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16">
      <h2
        id={`${id}-title`}
        className="relative mb-6 mt-16 text-[1.4375rem] leading-tight sm:text-[1.875rem]"
      >
        <span className="mr-3 text-graphite md:absolute md:right-full md:mr-14 lg:mr-12">
          {number}
        </span>
        {title}
      </h2>
      <div className="max-w-[38rem] space-y-6">{children}</div>
    </section>
  );
}

/** A neutral example for BuildDiagram (N.6). */
const EXAMPLE_BUILD: Diagram = {
  width: 1000,
  height: 200,
  nodes: [
    { id: "user", label: "A visitor", x: 10, y: 20, w: 180, h: 56, outside: true },
    { id: "web", label: "Web app", sub: "built by the owner", x: 280, y: 20, w: 200, h: 56 },
    { id: "core", label: "Core", sub: "built by a team", x: 560, y: 20, w: 180, h: 56, team: true },
    { id: "db", label: "A database", x: 820, y: 20, w: 170, h: 56, outside: true },
    { id: "page", label: "A page", x: 280, y: 130, w: 200, h: 56 },
  ],
  edges: [
    { from: "user", to: "web" },
    { from: "web", to: "core" },
    { from: "core", to: "db" },
    { from: "page", to: "web", plain: true },
  ],
  caption: "",
  step: 1,
};

/** Neutral example plates for the plate strip (N.6), newest first. */
const PLATES: PlateProject[] = [
  ["example-theorem", "Theorem", "N.9", "A main result", "The one-line lesson it proved.", "Mar – Jun 2026", 2026.17, "From Axiom N.1 (example)"],
  ["example-lemma", "Lemma", "N.8", "A small result", "Smaller, and proved in place.", "Sep – Dec 2025", 2025.67, ""],
  ["example-plate", "Theorem", "N.10", "An older result", "Plates run newest first.", "Feb – Jun 2025", 2025.08, "From Axiom N.1 (example)"],
].map(([slug, kind, number, title, theorem, period, start, origin]) => ({
  ...numberedProjects[0],
  slug: slug as string,
  kind: kind as PlateProject["kind"],
  number: number as string,
  title: title as string,
  theorem: theorem as string,
  period: period as string,
  start: start as number,
  uses: [],
  origin: origin as string,
}));

export default function SystemPage() {
  const runway = projects.find((p) => p.chart);

  return (
    <>
      <main id="main" tabIndex={-1} className="px-6 outline-none @container">
        <article aria-labelledby="system-title">
          <NotebookColumn className="pb-16 pt-28 sm:pb-24">
            <p className="text-[0.9375rem] text-graphite">
              Appendix to{" "}
              <Link href="/" className={link}>
                the main paper
              </Link>
            </p>
            <h1
              id="system-title"
              className="mt-6 text-[1.875rem] leading-tight sm:text-[2.875rem]"
            >
              Appendix N. Notation and conventions
            </h1>
            <p className="mt-6 max-w-[38rem]">
              The design system behind this site, shown with the real
              components. The written rules live in{" "}
              <a
                href="https://github.com/DimitarMalamski/Personal-Portfolio/blob/main/docs/DESIGN_SYSTEM.md"
                className={link}
              >
                the design system document
              </a>
              .
            </p>

            <Part id="colour" number="N.1" title="Colour">
              <p>
                Notebook paper in light mode, a blackboard in dark mode. Values
                are read live from the stylesheet; switch the theme to see the
                other set. Text colours must reach 4.5 to 1 on paper.
              </p>
              <div className="overflow-x-auto">
                <TokenSwatches />
              </div>
            </Part>

            <Part id="type" number="N.2" title="Type">
              <p>
                One typeface, STIX Two Text, sets everything. The handwriting
                face appears only in margin notes and on paper objects.
              </p>
              <ul className="space-y-3" aria-label="Type scale in pixels">
                {SCALE.map((px) => (
                  <li key={px} className="flex items-baseline gap-4">
                    <span className="tabular w-10 shrink-0 text-[0.8125rem] text-graphite">
                      {px}
                    </span>
                    <span style={{ fontSize: px, lineHeight: 1.2 }}>
                      {px === 19 ? "Body text, 19 pixels" : "Drawn by math"}
                    </span>
                  </li>
                ))}
              </ul>
              <p>
                Regular, <i>italic</i> and <b>bold</b>;{" "}
                <span className="smallcaps">labels in small caps</span>;
                old-style figures 1234567890 in text and{" "}
                <span className="tabular">lining figures 1234567890</span> in
                tables and charts.
              </p>
              <p className="hand-note text-[1.45rem] leading-none text-pen">
                the owner&apos;s hand, for notes only
              </p>
            </Part>

            <Part id="statements" number="N.3" title="Statements">
              <p>
                The paper vocabulary. Labels hang in the margin on large
                screens and run inline on small ones.
              </p>
              <Statement kind="Definition" number="N.1">
                A definition says what something is.
              </Statement>
              <Statement kind="Theorem" number="N.2" name="example" italic>
                A theorem states a lesson in one sentence, set in italics.
              </Statement>
              <Statement kind="Lemma" number="N.3" name="example">
                A lemma is a smaller result that supports the others.
              </Statement>
              <div>
                <p>
                  <i>Proof.</i> What was done and measured, in a few short
                  sentences, ending with the square. <Qed />
                </p>
              </div>
              <Statement kind="Remark" number="N.4">
                A remark adds a side note.
              </Statement>
              <div>
                <Statement kind="Problem" number="N.5" name="example">
                  A problem is still open but certain, set upright.
                </Statement>
                <p className="mt-1 text-[0.9375rem] text-graphite">
                  <span className="smallcaps">Status</span> One line on where
                  it stands.
                </p>
              </div>
              <div>
                <Statement kind="Conjecture" number="N.6" name="example" italic>
                  A conjecture is only a plan, set in italics.
                </Statement>
                <p className="mt-1 text-[0.9375rem] text-graphite">
                  <span className="smallcaps">Status</span> Says plainly that
                  it is not certain.
                </p>
              </div>
              <p className="text-[0.9375rem] text-graphite">
                Cross-references cite like a paper: from{" "}
                <CitePreview
                  href="#statements"
                  cited={{
                    heading: "Theorem N.2 (example)",
                    text: "A theorem states a lesson in one sentence, set in italics.",
                    italic: true,
                  }}
                  className="cite underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink"
                >
                  Theorem N.2
                </CitePreview>{" "}
                (example). Point at the reference, or focus it with the Tab
                key, to see the cited statement on a slip.
              </p>
              <p id="big-name">
                <i>The title.</i> The first screen starts with the name, set
                so large it fills the column, on a red rule; its letters rise
                from below the rule as the page opens.
              </p>
              <BigName as="p" name="Title on a rule" k={NAME_K} />
              <p id="front-matter">
                <i>Front matter.</i> After Figure 0, as its key: a few
                labelled fields that read in two seconds, each with its mark
                from the graph; links numbered like references.
              </p>
              <FrontMatter
                fields={[
                  {
                    label: "Now",
                    marker: "now",
                    text: "What is happening at the moment",
                  },
                  {
                    label: "Next",
                    marker: "next",
                    text: "What is still to come, and when",
                  },
                  {
                    label: "Contact",
                    marker: "pen",
                    links: [
                      { text: "One link", href: "#front-matter" },
                      {
                        text: "Another",
                        href: "#front-matter-2",
                        note: "a note",
                      },
                    ],
                  },
                ]}
              />
            </Part>

            <Part id="marks" number="N.4" title="Hand marks">
              <p>
                Written inline in the content, at most one or two per
                statement. Each draws itself once as it scrolls into view.
              </p>
              <dl className="space-y-4">
                {MARKS.map((m) => (
                  <div key={m.syntax}>
                    <dt className="text-[0.9375rem] text-graphite">
                      Written as “{m.syntax}”
                    </dt>
                    <dd>
                      <Marked text={m.text} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Part>

            <Part id="margin" number="N.5" title="Margin">
              <div className="relative">
                <p>
                  Notes in the right margin and doodles in the left margin
                  appear only on wide screens. They are decorative, so screen
                  readers skip them.
                </p>
                <MarginNote>like this!</MarginNote>
              </div>
              <div className="relative min-h-40">
                <MarginDoodle kind="venn" className="top-0" />
                <p className="text-graphite">
                  The doodles available are a Venn diagram and a curve.
                </p>
              </div>
            </Part>

            <Part id="figures" number="N.6" title="Figures">
              <p>
                Each project has a fingerprint: a rose curve picked from its
                name, so it always gets the same flower and no two projects
                share one.
              </p>
              <figure>
                {/* Four per row from tablets up, so the rows come out even. */}
                <div className="flex flex-wrap gap-6 sm:grid sm:w-fit sm:grid-cols-4">
                  {projects.map((p) => (
                    <div key={p.slug} className="flex flex-col items-center gap-2">
                      <svg
                        width={72}
                        height={72}
                        viewBox="0 0 72 72"
                        aria-hidden
                        className="graph-paper"
                      >
                        <path
                          d={rosePath(p.slug, 36, 36, 28)}
                          fill="none"
                          stroke="var(--pen)"
                          strokeWidth={1.2}
                        />
                      </svg>
                      <span className="text-[0.8125rem] text-graphite">
                        {p.short}
                      </span>
                    </div>
                  ))}
                </div>
                <figcaption className="mt-3 text-[0.9375rem] text-graphite">
                  Figure N.1. Project fingerprints on squared paper.
                </figcaption>
              </figure>
              <p>
                The graph of results puts every result in order of its start
                date, left to right, with the years underneath; the spacing
                is order, not scale. An arrow from A to B means A leads to
                B. Axioms are solid graphite, lemmas and theorems ink with
                their fingerprint, and dashed boxes have not happened yet. A
                brace under the years, its tip under the middle of the
                boxes, groups results that belong together, like a brace in
                a proof. Phones get the same nodes as a list,
                with the arrows as arcs on the left and each group as a small
                heading.
              </p>
              <figure>
                <ResultGraph
                  nodes={GRAPH}
                  lanes={GRAPH_LANES}
                  linkedTo="figures"
                />
                <figcaption className="mt-3 text-[0.9375rem] text-graphite">
                  Figure N.2. A graph of results with one node of each kind
                  and one group. Point at one to light up what led to it. On
                  wide screens it sits in a frame that scrolls sideways and
                  opens at the newest end: a fade marks each side with more
                  to see, and the buttons under it move along.
                </figcaption>
              </figure>
              <p id="theorem-example-lemma" data-statement="example-lemma">
                <i>Lemma N.8 (a small result).</i> Point at this statement to
                light its node in Figure N.2, and the other statement steps
                back to graphite.
              </p>
              <p id="theorem-example-theorem" data-statement="example-theorem">
                <i>Theorem N.9 (a main result).</i> Pointing at its node in
                the figure marks this statement the same way.
              </p>
              <p>
                A proof chart draws the dashed reference series against the
                solid main series, with the takeaway in its caption.
              </p>
              {runway?.chart && <ProofChart chart={runway.chart} number="N.3" />}
              <p>
                The plate strip shows every result as a large plate with its
                fingerprint, newest first, in a row that runs from window
                edge to window edge. The ruler above maps the whole row; its
                red window and the counter follow the scroll. The wheel,
                a drag, a swipe, the arrow keys and the buttons all move it,
                and each plate links to its project page (here, to the
                statement below).
              </p>
              <PlateStrip
                projects={PLATES}
                number="N.4"
                linkPrefix="#theorem-"
              />
              <p id="theorem-example-plate">
                <i>Theorem N.10 (an older result).</i> The third plate links
                here.
              </p>
              <p>
                A project page draws how the project is built. The
                project&rsquo;s own parts are in pen, a team&rsquo;s in
                pencil, and anything outside the project is dashed. Point at
                or focus a part to light it and what it connects to.
              </p>
              <figure>
                <BuildDiagram diagram={EXAMPLE_BUILD} title="an example" />
                <figcaption className="mt-3 text-[0.9375rem]">
                  <span className="font-bold">Figure N.5.</span> How it is
                  built (BuildDiagram).
                </figcaption>
              </figure>
              <p>
                Its screenshots are drawn in pen ink, like a plate&rsquo;s,
                and show their real colours on hover, focus or a tap.
              </p>
              <figure className="max-w-[32rem]">
                <InkShot
                  shot={{ src: "/plates/eventflow.webp", page: "a project", width: 960, height: 720 }}
                  alt="Screenshot of a project page"
                  sizes="32rem"
                  tag
                />
                <figcaption className="mt-3 text-[0.9375rem]">
                  <span className="font-bold">Figure N.6.</span> A screenshot in
                  ink (InkShot).
                </figcaption>
              </figure>
              <p>
                A project page opens with a cover, like the first page of a
                chapter: its rose draws itself, then its label, title and
                theorem fade in. On the real page it is about one window
                tall and the title is the page&rsquo;s only h1.
              </p>
              <ProjectCover
                slug="example-theorem"
                label="Theorem N.9"
                title="A main result"
                theorem="The one-line lesson it proved."
                titleId="cover-example-title"
                backHref="#figures"
                next="#proof-example"
                example
              />
              <p>
                Its proof follows as numbered steps. A step with evidence
                opens and closes, and its circle fills with pen while open;
                the first one is open at load.
              </p>
              <ProofSteps
                id="proof-example"
                note={false}
                tech={["a tool", "another tool"]}
                steps={[
                  {
                    text: "A first step, with its ==key result== marked.",
                    evidence: (
                      <figure>
                        <BuildDiagram diagram={EXAMPLE_BUILD} title="an example" />
                        <figcaption className="mt-3 text-[0.9375rem]">
                          <span className="font-bold">Figure N.7.</span> The
                          evidence for step 1.
                        </figcaption>
                      </figure>
                    ),
                  },
                  { text: "A step without evidence: plain text, no toggle." },
                  {
                    text: "A step whose evidence starts closed.",
                    evidence: (
                      <figure className="max-w-[32rem]">
                        <InkShot
                          shot={{ src: "/plates/runway.webp", page: "a project", width: 960, height: 720, dark: true }}
                          alt="Screenshot of another project page"
                          sizes="32rem"
                        />
                        <figcaption className="mt-3 text-[0.9375rem]">
                          <span className="font-bold">Figure N.8.</span> The
                          evidence for step 3.
                        </figcaption>
                      </figure>
                    ),
                  },
                ]}
              />
              <p>
                The open problems sit beside a golden spiral: one Fibonacci
                square per semester, smallest first, tinted when done,
                striped for now and empty when still to come. A red dot
                marks now, and a dashed red turn past the end is what
                might come next. Point at or focus a square to see its
                semester.
              </p>
              <div className="max-w-[36rem]">
                <GoldenSpiral
                  squares={SPIRAL}
                  number="N.9"
                  end="The goal"
                  endNote="A date · Problem N.1"
                  next="next? · Conjecture N.2"
                  label="Example squares on a golden spiral"
                />
              </div>
              <p id="path-graph-example">
                A path over time: a curve that rises over the years, a dot and
                two lines for each event, solid up to now and dashed after it.
                On the home page it is pinned and draws itself as you scroll;
                on phones the dots get numbers and the events a list.
              </p>
              <PathGraph
                className="lg:w-[48rem]"
                id="path-graph-n"
                events={PATH}
                from={2001}
                to={2008}
                now={2006.5}
                number="N.10"
                title="Figure N.10: an example path over time"
                caption="An example path. Solid = done, dashed = still to come."
                sizes={["md"]}
              />
            </Part>

            <Part id="objects" number="N.7" title="Paper objects">
              <p>
                Taped into the notebook, they keep their own colours in dark
                mode. One or two on the whole site.
              </p>
              <div className="sticky-note">
                <p className="sticky-title">a sticky note</p>
                <p>Short lists, like what is happening right now.</p>
              </div>
            </Part>

            <Part id="references-example" number="N.8" title="References">
              <p>
                Each reference is one row and one link: the number, a small
                icon drawn in pen, the title with where it goes underneath,
                and an arrow. Point at a row, or reach it with the Tab key,
                and the pen underlines it. The quickest way gets a copy
                button of its own.
              </p>
              <ReferenceRows refs={REFS} />
              <p>
                Beside them on wide screens, under them on smaller ones, a
                paper plane links to the email. Click it and it flies off
                before the email app opens; with reduced motion it opens at
                once.
              </p>
              <div className="overflow-x-clip">
                <PaperPlane href="mailto:name@example.org" className="max-w-[20rem]" />
              </div>
            </Part>

            <Part id="motion" number="N.9" title="Motion and access">
              <p>
                Content never waits for an animation. With reduced motion
                switched on, nothing moves; without JavaScript, everything
                shows in its final state. Every control works with a
                keyboard, and the focus ring is the red margin pen.
              </p>
              <p>
                <a href="#main" className={link}>
                  Focus me with the Tab key
                </a>{" "}
                to see the focus ring.
              </p>
            </Part>
          </NotebookColumn>
        </article>
      </main>
      <Footer />
    </>
  );
}
