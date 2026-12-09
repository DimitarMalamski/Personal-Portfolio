/*
 * Building blocks for the "math paper" layout: numbered sections and
 * statements (Definition, Theorem, Problem, …) in LaTeX style.
 */

/**
 * The page column with the notebook's red margin line on its left (on wide
 * screens). Stacked columns join into one continuous line. From `lg` the
 * column uses the whole window: a narrow margin column for section numbers
 * and statement labels, the red line, then the content (text keeps its own
 * measure). Its sizes live in globals.css (`.notebook`), so a full-bleed
 * figure can reach the window edges from inside it (see PlateStrip).
 */
export function NotebookColumn({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="notebook">
      <div
        className={`notebook-col md:border-l md:border-margin/50 md:pl-10 lg:pl-6 ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

type PaperSectionProps = {
  id: string;
  number: number;
  title: string;
  wide?: boolean;
  /** Holds a full-bleed figure: the section becomes its size container. */
  bleed?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function PaperSection({
  id,
  number,
  title,
  wide,
  bleed,
  className = "",
  children,
}: PaperSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-16 px-6 ${bleed ? "@container" : ""} ${className}`}
    >
      <NotebookColumn className="py-16 sm:py-24">
        <h2
          id={`${id}-title`}
          className="relative mb-8 text-[1.875rem] leading-tight sm:text-[2.875rem]"
        >
          {/* On wide screens the number hangs left of the margin line. */}
          <span className="mr-3 text-graphite md:absolute md:right-full md:mr-14 lg:mr-12">
            §{number}
          </span>
          {title}
        </h2>
        <div className={`space-y-7 ${wide ? "" : "max-w-[38rem]"}`}>
          {children}
        </div>
      </NotebookColumn>
    </section>
  );
}

type LabelProps = {
  kind: string;
  number: string;
  name?: string;
  /** Extra right margin when the parent has its own left padding. */
  offsetClass?: string;
};

/**
 * "Definition 1.1 (name)." On large screens it hangs in the margin left of
 * the red line; below that it runs inline at the start of the text. Only one
 * of the two is ever displayed, so screen readers hear it once.
 */
function StatementLabel({
  kind,
  number,
  name,
  offsetClass = "lg:mr-12",
}: LabelProps) {
  return (
    <>
      <span
        className={`absolute right-full top-0 hidden w-max max-w-[8.5rem] text-right text-[0.9375rem] lg:block ${offsetClass}`}
      >
        <span className="whitespace-nowrap font-bold">
          {kind} {number}
        </span>
        {name && (
          <span className="block text-[0.9375rem] italic leading-snug text-graphite">
            {name}
          </span>
        )}
      </span>
      <span className="lg:hidden">
        <span className="font-bold">
          {kind} {number}
        </span>
        {name && <span> ({name})</span>}
        <span className="font-bold">.</span>{" "}
      </span>
    </>
  );
}

type StatementProps = LabelProps & {
  /** Theorems and conjectures are set in italics, as in LaTeX. */
  italic?: boolean;
  /** Put block content (lists) below the label instead of inline. */
  block?: boolean;
  children: React.ReactNode;
};

export function Statement({
  italic,
  block,
  children,
  ...label
}: StatementProps) {
  const Body = block ? "div" : "span";
  return (
    <div className="relative">
      <StatementLabel {...label} />
      <Body className={italic ? "italic" : undefined}>{children}</Body>
    </div>
  );
}

/** The end-of-proof square. */
export function Qed() {
  return (
    <span
      role="img"
      aria-label="end of proof"
      className="text-[0.8em] text-graphite"
    >
      ∎
    </span>
  );
}
