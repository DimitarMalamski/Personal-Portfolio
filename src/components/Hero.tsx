import BigName from "@/components/BigName";
import FrontMatter from "@/components/FrontMatter";
import PathGraph from "@/components/PathGraph";
import { pathEvents, pathYears } from "@/data/path";
import { decimalYear, frontMatter, profile, references } from "@/data/profile";

/*
 * The first screen (spec 0008): the name, set huge across the column on a
 * red rule, its letters rising into place; the tagline and the two buttons
 * under it; then Figure 0, the path from the first line of code to a
 * degree, and the front matter. The text is in the HTML and readable at
 * once; motion only plays with JavaScript and no reduced-motion preference.
 *
 * "now" on the graph is worked out here, on the server, when the page is
 * built, like the golden spiral in §3.
 */

// Contact, as in §4: the email address, LinkedIn and GitHub.
const contact = ["Email", "LinkedIn", "GitHub"].flatMap((label) =>
  references
    .filter((r) => r.label === label)
    .map((r) => ({ text: label === "Email" ? r.text : label, href: r.href })),
);

export default function Hero() {
  const now = decimalYear(new Date());

  return (
    <section id="top" className="hero relative px-6 pb-12 pt-24 md:pt-28 lg:pl-[11.5625rem] lg:pr-8">
      <div aria-hidden className="hero-paper graph-paper pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-[50rem] lg:mx-0 lg:max-w-none">
        <BigName name={profile.name} />

        <div className="mt-5 flex flex-col gap-5 md:mt-6 md:flex-row md:items-center md:justify-between md:gap-8">
          <p className="text-[1.4375rem] italic leading-snug text-balance text-graphite md:text-[1.875rem]">
            {profile.tagline}
          </p>
          <div className="hero-actions flex shrink-0 gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-sm bg-ink px-6 py-2.5 text-paper transition-opacity hover:opacity-85"
            >
              View projects
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm border border-ink/40 px-6 py-2.5 text-ink transition-colors hover:border-ink"
            >
              CV
            </a>
          </div>
        </div>

        <PathGraph
          className="mt-10 md:mt-12"
          events={pathEvents}
          from={pathYears.from}
          to={pathYears.to}
          now={now}
          number="0"
          title="Figure 0: my path from the first line of code to a degree"
          caption="From the first line of code to a degree. Solid = done, dashed = still to come."
          pinned
        />

        <FrontMatter
          className="mt-12 max-w-2xl xl:max-w-4xl"
          fields={[...frontMatter, { label: "Contact", links: contact }]}
        />
      </div>
    </section>
  );
}
