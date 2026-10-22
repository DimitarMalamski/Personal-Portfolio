/*
 * Building blocks for the "math paper" layout: numbered sections and
 * statements (Definition, Theorem, Corollary, …) in LaTeX style.
 */

/**
 * The page column with the notebook's red margin line on its left (on wide
 * screens). Stacked columns join into one continuous line. On large screens
 * the margin widens to hold section numbers and statement labels.
 */
export function NotebookColumn({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[50rem] md:pl-24 lg:max-w-[60rem] lg:pl-48">
      <div
        className={`notebook-col md:border-l md:border-margin/50 md:pl-10 ${className}`}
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
  children: React.ReactNode;
};

export function PaperSection({
  id,
  number,
  title,
  wide,
  children,
}: PaperSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16 px-6"
    >
      <NotebookColumn className="py-16 sm:py-24">
        <h2
          id={`${id}-title`}
          className="relative mb-8 text-[1.875rem] leading-tight sm:text-[2.875rem]"
        >
          {/* On wide screens the number hangs left of the margin line. */}
          <span className="mr-3 text-graphite md:absolute md:right-full md:mr-14">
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
export function StatementLabel({
  kind,
  number,
  name,
  offsetClass = "lg:mr-14",
}: LabelProps) {
  return (
    <>
      <span
        className={`absolute right-full top-0 hidden w-40 text-right lg:block ${offsetClass}`}
      >
        <span className="font-bold">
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
  /** Theorems and corollaries are set in italics, as in LaTeX. */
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
    <span role="img" aria-label="end of proof" className="text-ink">
      ∎
    </span>
  );
}
