import TokenSwatches from "@/features/system/TokenSwatches";
import Part from "../Part";

/** N.1. Colour. */
export default function ColourPart() {
  return (
    <Part id="colour" number="N.1" title="Colour">
      <p>
        Notebook paper in light mode, a blackboard in dark mode. Values
        are read live from the stylesheet; switch the theme to see the
        other set. Text colours must reach 4.5 to 1 on paper.
      </p>
      <div className="overflow-x-auto">
        <TokenSwatches />
      </div>
    </Part>
  );
}
