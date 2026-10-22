/*
 * Building blocks for the "math paper" layout: numbered sections and
 * statements (Definition, Theorem, Corollary, …) in LaTeX style.
 */

/**
 * The page column with the notebook's red margin line on its left (on wide
 * screens). Stacked columns join into one continuous line.
 */
export function NotebookColumn({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[50rem] md:pl-24">
      <div className={`md:border-l md:border-margin/50 md:pl-10 ${className}`}>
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

type StatementProps = {
  kind: string;
  number: string;
  name?: string;
  /** Theorems and corollaries are set in italics, as in LaTeX. */
  italic?: boolean;
  children: React.ReactNode;
};

export function Statement({
  kind,
  number,
  name,
  italic,
  children,
}: StatementProps) {
  return (
    <div>
      <span className="font-bold">
        {kind} {number}
      </span>
      {name && <span> ({name})</span>}
      <span className="font-bold">.</span>{" "}
      <span className={italic ? "italic" : undefined}>{children}</span>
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
