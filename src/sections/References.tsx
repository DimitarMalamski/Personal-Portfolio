import { ArrowUpRight } from "lucide-react";
import { PaperSection } from "@/components/Paper";
import { references } from "@/data/profile";

export default function References() {
  return (
    <PaperSection id="references" number={4} title="References">
      <p>The quickest way to reach me is email.</p>
      <ol className="space-y-3">
        {references.map((ref, i) => (
          <li key={ref.label} className="flex gap-4">
            <span className="w-8 shrink-0 text-muted">[{i + 1}]</span>
            <span>
              {ref.label}.{" "}
              <a
                href={ref.href}
                {...(ref.href.startsWith("http") || ref.href.endsWith(".pdf")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-flex items-center gap-1 text-trace underline decoration-trace/40 underline-offset-4 transition-colors hover:decoration-trace"
              >
                {ref.text}
                {ref.href.startsWith("http") && (
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                )}
              </a>
            </span>
          </li>
        ))}
      </ol>
    </PaperSection>
  );
}
