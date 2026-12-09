import PaperPlane from "@/features/references/PaperPlane";
import ReferenceRows from "@/features/references/ReferenceRows";
import { REFS } from "../examples";
import Part from "../Part";

/** N.8. References. */
export default function ReferencesPart() {
  return (
    <Part id="references-example" number="N.8" title="References">
      <p>
        Each reference is one row and one link: the number, a small
        icon drawn in pen, the title with where it goes underneath,
        and an arrow. Point at a row, or reach it with the Tab key,
        and the pen underlines it. The quickest way gets a copy
        button of its own.
      </p>
      <ReferenceRows refs={REFS} />
      <p>
        Beside them on wide screens, under them on smaller ones, a
        paper plane links to the email. Click it and it flies off
        before the email app opens; with reduced motion it opens at
        once.
      </p>
      <div className="overflow-x-clip">
        <PaperPlane href="mailto:name@example.org" className="max-w-[20rem]" />
      </div>
    </Part>
  );
}
