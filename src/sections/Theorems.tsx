import { PaperSection } from "@/components/Paper";
import MarginNote from "@/components/MarginNote";
import PlateStrip from "@/components/PlateStrip";
import { cameFromText } from "@/components/Proof";
import { numberedProjects } from "@/data/projects";

/** §2: every project once, as a plate that opens its own page. */
export default function Theorems() {
  // Every project as a plate, newest first (ties keep the § order).
  const plates = [...numberedProjects]
    .sort((a, b) => b.start - a.start)
    .map((p) => ({ ...p, origin: cameFromText(p.uses) }));

  return (
    <PaperSection id="projects" number={2} title="Theorems" wide bleed>
      <p className="relative max-w-[38rem]">
        Each project is a theorem: a one-line lesson, with its full proof on
        its own page. Smaller results are lemmas.
        <MarginNote arrow="down-left" className="top-2">
          <span className="block whitespace-nowrap">drag it sideways,</span>
          <span className="block whitespace-nowrap">or pick a plate</span>
        </MarginNote>
      </p>

      <PlateStrip projects={plates} />
    </PaperSection>
  );
}
