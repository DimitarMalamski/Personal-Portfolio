import Link from "next/link";
import { rosePath } from "@/components/RoseCurve";

/*
 * The cover of a project page (spec 0005), like the first page of a
 * chapter: about one window tall, the project's own rose drawing itself in
 * pen, then its statement label, title (the page's only h1) and theorem,
 * and a "scroll to read" link down to the proof.
 *
 * The motion is CSS only and runs only while html[data-motion] is set (no
 * reduced-motion preference, JavaScript on); otherwise everything is shown
 * at once. The title and theorem are in the HTML from the start. In print
 * only the label, title and theorem remain.
 */
export default function ProjectCover({
  slug,
  label,
  title,
  theorem,
  titleId,
  backHref = "/#projects",
  next = "#proof",
  example = false,
}: {
  /** Picks the project's rose. */
  slug: string;
  /** "Theorem 2.3" */
  label: string;
  title: string;
  theorem: string;
  titleId: string;
  backHref?: string;
  /** Where "scroll to read" goes. */
  next?: string;
  /** On /system: not window tall, and the title is not the page's h1. */
  example?: boolean;
}) {
  const Title = example ? "p" : "h1";
  return (
    <header
      className={`project-cover ${example ? "project-cover-example" : ""}`}
    >
      <Link
        href={backHref}
        className="cover-back self-start text-[0.9375rem] text-pen underline decoration-pen/40 underline-offset-4 hover:decoration-pen"
      >
        ← All projects
      </Link>

      <div className="cover-body">
        <svg viewBox="0 0 200 200" aria-hidden className="cover-rose">
          <path
            d={rosePath(slug, 100, 100, 94)}
            pathLength={1}
            fill="none"
            stroke="var(--pen)"
            strokeWidth={1.1}
            strokeLinejoin="round"
          />
        </svg>
        <div className="cover-text">
          <p className="text-[1.1875rem] text-graphite">{label}</p>
          <Title
            id={titleId}
            className="mt-1 text-[2.875rem] leading-tight lg:text-[3.75rem]"
          >
            {title}
          </Title>
          <p className="mx-auto mt-3 max-w-[38rem] text-[1.4375rem] italic leading-snug text-graphite">
            {theorem}
          </p>
        </div>
      </div>

      <a href={next} className="cover-cue text-[0.9375rem] text-graphite">
        scroll to read <span aria-hidden>↓</span>
      </a>
    </header>
  );
}
