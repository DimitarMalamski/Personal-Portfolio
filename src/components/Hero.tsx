import BigName from "@/components/BigName";
import FrontMatter from "@/components/FrontMatter";
import PathGraph from "@/components/PathGraph";
import { pathEvents, pathYears } from "@/data/path";
import { decimalYear, frontMatter, profile, references } from "@/data/profile";

/*
 * The first screen (spec 0008): the name, set huge across the column on a
 * red rule, its letters rising into place, and the tagline, centred on
 * the first screen; then Figure 0, the path from the first line of code to
 * a degree; then the two buttons and the front matter. The text is in the HTML and readable at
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
    <section id="top" className="hero relative px-6 pb-12 pt-24 md:pt-28 lg:px-[11.5625rem]">
      <div aria-hidden className="hero-paper graph-paper pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-[50rem] lg:mx-0 lg:max-w-none">
        {/* The first screen: only the name and the tagline, centred. */}
        <div className="hero-cover flex min-h-[calc(100svh-9rem)] flex-col justify-center md:min-h-[calc(100svh-10rem)]">
          <BigName name={profile.name} />
          <p className="mt-5 text-[1.4375rem] italic leading-snug text-balance text-graphite md:mt-6 md:text-[1.875rem]">
            {profile.tagline}
          </p>
        </div>

        <PathGraph
          className="mt-4"
          events={pathEvents}
          from={pathYears.from}
          to={pathYears.to}
          now={now}
          number="0"
          title="Figure 0: my path from the first line of code to a degree"
          caption="From the first line of code to a degree. Solid = done, dashed = still to come."
          pinned
        />

        {/* After the figure: the two buttons, then the front matter. */}
        <div className="hero-actions mt-12 flex gap-3">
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

        <FrontMatter
          className="mt-10 max-w-2xl xl:max-w-4xl"
          fields={[...frontMatter, { label: "Contact", links: contact }]}
        />
      </div>
    </section>
  );
}
