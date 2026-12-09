import MarginDoodle from "@/components/MarginDoodle";
import MarginNote from "@/components/MarginNote";
import Part from "../Part";

/** N.5. Margin. */
export default function MarginPart() {
  return (
    <Part id="margin" number="N.5" title="Margin">
      <div className="relative">
        <p>
          Notes in the right margin and doodles in the left margin
          appear only on wide screens. They are decorative, so screen
          readers skip them.
        </p>
        <MarginNote>like this!</MarginNote>
      </div>
      <div className="relative min-h-40">
        <MarginDoodle kind="venn" className="top-0" />
        <p className="text-graphite">
          The doodles available are a Venn diagram and a curve.
        </p>
      </div>
    </Part>
  );
}
