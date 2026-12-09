import Marked from "@/components/Marked";
import { MARKS } from "../examples";
import Part from "../Part";

/** N.4. Hand marks. */
export default function HandMarksPart() {
  return (
    <Part id="marks" number="N.4" title="Hand marks">
      <p>
        Written inline in the content, at most one or two per
        statement. Each draws itself once as it scrolls into view.
      </p>
      <dl className="space-y-4">
        {MARKS.map((m) => (
          <div key={m.syntax}>
            <dt className="text-[0.9375rem] text-graphite">
              Written as “{m.syntax}”
            </dt>
            <dd>
              <Marked text={m.text} />
            </dd>
          </div>
        ))}
      </dl>
    </Part>
  );
}
