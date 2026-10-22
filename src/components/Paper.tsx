/*
 * Building blocks for the "math paper" layout: numbered sections and
 * statements (Definition, Theorem, Corollary, …) in LaTeX style.
 */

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
      className="scroll-mt-20 px-6 py-20 sm:py-28"
    >
      <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        <h2
          id={`${id}-title`}
          className="serif mb-10 flex items-baseline gap-4 text-3xl text-ink sm:text-4xl"
        >
          <span className="text-trace">§{number}</span>
          <span>{title}</span>
        </h2>
        <div className="serif space-y-8 text-lg leading-relaxed text-ink/90">
          {children}
        </div>
      </div>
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
    <span aria-label="end of proof" className="float-right text-ink">
      ∎
    </span>
  );
}
