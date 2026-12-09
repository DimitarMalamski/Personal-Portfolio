import { SCALE } from "../examples";
import Part from "../Part";

/** N.2. Type. */
export default function TypePart() {
  return (
    <Part id="type" number="N.2" title="Type">
      <p>
        One typeface, STIX Two Text, sets everything. The handwriting face
        appears only in margin notes and on paper objects.
      </p>
      <ul className="space-y-3" aria-label="Type scale in pixels">
        {SCALE.map((px) => (
          <li key={px} className="flex items-baseline gap-4">
            <span className="tabular w-10 shrink-0 text-[0.8125rem] text-graphite">
              {px}
            </span>
            <span style={{ fontSize: px, lineHeight: 1.2 }}>
              {px === 19 ? "Body text, 19 pixels" : "Drawn by math"}
            </span>
          </li>
        ))}
      </ul>
      <p>
        Regular, <i>italic</i> and <b>bold</b>;{" "}
        <span className="smallcaps">labels in small caps</span>; old-style
        figures 1234567890 in text and{" "}
        <span className="tabular">lining figures 1234567890</span> in tables and
        charts.
      </p>
      <p className="hand-note text-[1.45rem] leading-none text-pen">
        the owner&apos;s hand, for notes only
      </p>
    </Part>
  );
}
