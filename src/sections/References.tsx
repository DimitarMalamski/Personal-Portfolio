import { PaperSection } from "@/components/Paper";
import { references } from "@/data/profile";

export default function References() {
  return (
    <PaperSection id="references" number={4} title="References">
      <p>The quickest way to reach me is email.</p>
      <ol className="space-y-2">
        {references.map((ref, i) => (
          <li key={ref.label} className="flex gap-4">
            <span className="tabular w-8 shrink-0 text-graphite">[{i + 1}]</span>
            <span>
              {ref.label}.{" "}
              <a
                href={ref.href}
                className="text-pen underline decoration-pen/40 underline-offset-4 hover:decoration-pen"
              >
                {ref.text}
              </a>
            </span>
          </li>
        ))}
      </ol>
    </PaperSection>
  );
}
