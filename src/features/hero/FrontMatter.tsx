/*
 * A paper's front matter, set as the key of Figure 0 (spec 0008): a few
 * labelled fields, each with the mark it has on the graph (the red "now"
 * dot, the open dot of what is still to come, a pen for contact), so the
 * key facts read in two seconds. Links are numbered like a paper's
 * references, [1] [2] [3].
 */

export type FrontMatterField = {
  label: string;
  /** The mark beside the field, as on the graph. */
  marker?: "now" | "next" | "pen";
  text?: string;
  /** Links as a numbered list, with an optional quiet note after each. */
  links?: { text: string; href: string; note?: string }[];
};

function Marker({ kind }: { kind: NonNullable<FrontMatterField["marker"]> }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 24"
      className="absolute left-0 top-0 h-6 w-7 overflow-visible"
    >
      {kind === "now" && <circle cx="10" cy="12" r="7" fill="var(--margin)" />}
      {kind === "next" && (
        <circle
          cx="10"
          cy="12"
          r="6"
          fill="var(--paper)"
          stroke="var(--pen)"
          strokeWidth="2"
        />
      )}
      {kind === "pen" && (
        <path
          d="M3 19 L19 6 L24 11 L8 23 L1 24 Z"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function FrontMatter({
  fields,
  className = "",
}: {
  fields: FrontMatterField[];
  className?: string;
}) {
  return (
    <dl
      className={`front-matter grid gap-x-10 gap-y-6 border-t border-rule pt-6 text-left sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_max-content] ${className}`}
    >
      {fields.map((f) => (
        // The mark sits inside the <dt> (a <dl> group may hold only <dt> and
        // <dd>), placed in the gutter on the left.
        <div
          key={f.label}
          className={f.marker ? "relative min-w-0 pl-10" : "min-w-0"}
        >
          <dt className="smallcaps text-[0.9375rem] text-graphite">
            {f.marker && <Marker kind={f.marker} />}
            {f.label}
          </dt>
          <dd className="mt-1 leading-snug text-ink">
            {f.text}
            {f.links && (
              <ol className="space-y-1.5">
                {f.links.map((link, i) => (
                  <li key={link.href} className="flex items-baseline gap-2">
                    <span aria-hidden className="tabular text-pen">
                      [{i + 1}]
                    </span>
                    <a href={link.href} className="fm-link min-w-0">
                      {link.text}
                    </a>
                    {link.note && (
                      <i className="text-[0.875rem] text-graphite">
                        {link.note}
                      </i>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
