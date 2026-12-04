import { Fragment } from "react";

/*
 * A paper's front matter, under the title: a few labelled fields in small
 * caps over plain text, so the key facts read in two seconds. Quiet on
 * purpose; the drawing above stays the one bold thing.
 */

export type FrontMatterField = {
  label: string;
  text?: string;
  /** Links written as a list in words: "a, b and c". */
  links?: { text: string; href: string }[];
};

export default function FrontMatter({
  fields,
  className = "",
}: {
  fields: FrontMatterField[];
  className?: string;
}) {
  return (
    <dl
      className={`front-matter grid gap-x-8 gap-y-2 border-t border-rule pt-4 text-left sm:grid-cols-3 sm:gap-y-0 ${className}`}
    >
      {fields.map((f) => (
        <div
          key={f.label}
          className="grid grid-cols-[5.5rem_1fr] items-baseline sm:block"
        >
          <dt className="smallcaps text-[0.9375rem] text-graphite">{f.label}</dt>
          <dd className="text-[0.9375rem] leading-snug text-ink">
            {f.text}
            {f.links?.map((link, i, all) => (
              <Fragment key={link.href}>
                {i > 0 && (i === all.length - 1 ? " and " : ", ")}
                <a
                  href={link.href}
                  className="text-pen underline decoration-pen/40 underline-offset-4 hover:decoration-pen"
                >
                  {link.text}
                </a>
              </Fragment>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
