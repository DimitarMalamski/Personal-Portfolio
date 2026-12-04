import CopyButton from "@/components/CopyButton";
import MarginDoodle from "@/components/MarginDoodle";
import MarginNote from "@/components/MarginNote";
import { PaperSection, Statement } from "@/components/Paper";
import { profile, references } from "@/data/profile";

const linkClass =
  "text-pen underline decoration-pen/40 underline-offset-4 hover:decoration-pen";

// For "Cite this page": a BibTeX entry, the way papers are cited.
const bibtex = `@misc{malamski${new Date().getFullYear()},
  author = {${profile.name}},
  title  = {${profile.tagline.replace(/\.$/, "")}},
  year   = {${new Date().getFullYear()}},
  url    = {https://dimitarmalamski.com}
}`;

export default function References() {
  return (
    <PaperSection id="references" number={4} title="References">
      <div className="relative">
        <MarginDoodle kind="plane" className="top-14" />
        <Statement kind="Exercise" number="4.1" name="for the reader">
          Show that we should talk. <i>Hint:</i> [3] is the quickest.
        </Statement>
      </div>

      <ol className="space-y-3">
        {references.map((ref, i) => (
          <li key={ref.label} className="relative flex gap-4">
            {ref.label === "Email" && (
              <MarginNote className="-top-1">the fastest way</MarginNote>
            )}
            <span className="tabular w-8 shrink-0 text-graphite">[{i + 1}]</span>
            <span>
              D. Malamski. <i>{ref.title}.</i>{" "}
              {ref.label !== "Email" && <>{ref.label}: </>}
              <a href={ref.href} className={linkClass}>
                {ref.text}
              </a>
              .
              {ref.label === "Email" && (
                <span className="ml-3">
                  <CopyButton text={ref.text} label="Copy address" />
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>

      <p className="text-[0.9375rem] text-graphite">
        Writing something about this site?{" "}
        <CopyButton text={bibtex} label="Cite this page (BibTeX)" />
      </p>
    </PaperSection>
  );
}
