import CopyButton from "@/features/references/CopyButton";
import { PaperSection, Statement } from "@/components/Paper";
import PaperPlane from "@/features/references/PaperPlane";
import ReferenceRows from "@/features/references/ReferenceRows";
import { profile, references } from "@/data/profile";
import { SITE_URL } from "@/config/site";

// For "Cite this page": a BibTeX entry, the way papers are cited.
const bibtex = `@misc{malamski${new Date().getFullYear()},
  author = {${profile.name}},
  title  = {${profile.tagline.replace(/\.$/, "")}},
  year   = {${new Date().getFullYear()}},
  url    = {${SITE_URL}}
}`;

const email = references.find((r) => r.href.startsWith("mailto:"));

/*
 * §4 (spec 0007): the exercise, the references as rows, and "Cite this
 * page" on the left; on the right, a paper plane to send an email. Below
 * `lg`, one column with the plane after the rows. The section clips
 * sideways so the plane can fly off the page without a sideways scroll.
 */
export default function References() {
  return (
    <PaperSection
      id="references"
      number={4}
      title="References"
      wide
      className="overflow-x-clip"
    >
      <div className="grid gap-y-10 lg:grid-cols-[minmax(0,46rem)_minmax(14rem,18rem)] lg:items-center lg:gap-x-12 xl:grid-cols-[minmax(0,46rem)_minmax(16rem,24rem)] xl:gap-x-16">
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

        {email && (
          <PaperPlane
            href={email.href}
            className="max-w-[18rem] sm:max-w-[22rem] lg:max-w-none"
          />
        )}
      </div>
    </PaperSection>
  );
}
