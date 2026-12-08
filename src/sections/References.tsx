import CopyButton from "@/components/CopyButton";
import { PaperSection, Statement } from "@/components/Paper";
import ReferenceRows from "@/components/ReferenceRows";
import { profile, references } from "@/data/profile";

// For "Cite this page": a BibTeX entry, the way papers are cited.
const bibtex = `@misc{malamski${new Date().getFullYear()},
  author = {${profile.name}},
  title  = {${profile.tagline.replace(/\.$/, "")}},
  year   = {${new Date().getFullYear()}},
  url    = {https://dimitarmalamski.com}
}`;

/*
 * §4 (spec 0007): the exercise, the references as rows, and "Cite this
 * page".
 */
export default function References() {
  return (
    <PaperSection id="references" number={4} title="References" wide>
      <div className="max-w-[46rem]">
        <div className="space-y-7">
          <Statement kind="Exercise" number="4.1" name="for the reader">
            Show that we should talk. <i>Hint:</i> [3] is the quickest.
          </Statement>

          <ReferenceRows refs={references} />

          <p className="text-[0.9375rem] text-graphite">
            Writing something about this site?{" "}
            <CopyButton text={bibtex} label="Cite this page (BibTeX)" />
          </p>
        </div>
      </div>
    </PaperSection>
  );
}
