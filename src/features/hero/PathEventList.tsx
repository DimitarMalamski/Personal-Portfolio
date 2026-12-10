import { Fragment } from "react";
import { pathNote, type PathEvent } from "@/data/path";

/*
 * Figure 0's events in words: on phones, a numbered list under the compact
 * (numbered) figure; from tablets up, the same list for screen readers
 * only, since the labels show on the figure.
 */
export default function PathEventList({
  events: sorted,
  now,
}: {
  events: PathEvent[];
  now: number;
}) {
  return (
    <>
      {/* Phones: the events in words, under the numbered figure. */}
      <ol className="pg-list mt-5 space-y-1.5 text-small md:hidden">
        {sorted.map((e, i) => (
          <li
            key={e.id}
            className="grid grid-cols-[1.75rem_1fr] items-baseline"
          >
            <span className="tabular text-graphite">{i + 1}.</span>
            <span>
              {e.href ? (
                <a href={e.href} className="pg-list-link">
                  {e.title}
                </a>
              ) : (
                e.title
              )}
              <span className="text-graphite">
                : {e.note}
                {e.links?.map((l, j) => (
                  <Fragment key={`${j}-${l.text}`}>
                    {j > 0 ? ", " : " "}
                    <a href={l.href} className="pg-list-link">
                      {l.text}
                    </a>
                  </Fragment>
                ))}
              </span>
            </span>
          </li>
        ))}
      </ol>
      {/* Tablets up: the same, for screen readers only (the labels show). */}
      <ol className="sr-only hidden md:block">
        {sorted.map((e) => (
          <li key={e.id}>
            {e.title}: {pathNote(e)}
            {e.at > now ? " (still to come)" : ""}
          </li>
        ))}
      </ol>
    </>
  );
}
