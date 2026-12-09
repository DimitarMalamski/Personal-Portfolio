import BigName from "@/features/hero/BigName";
import FrontMatter from "@/features/hero/FrontMatter";
import PathGraph from "@/features/hero/PathGraph";
import { pathEvents, pathYears } from "@/data/path";
import { decimalYear, frontMatter, profile, references } from "@/data/profile";

/*
 * The first screen (spec 0008): the name, set huge across the column on a
 * red rule, its letters rising into place, and the tagline, centred on
 * the first screen; then Figure 0, the path from the first line of code to
 * a degree; then the two ways on (the projects, the CV) and the front
 * matter, set as the figure's key. The text is in the HTML and readable at
 * once; motion only plays with JavaScript and no reduced-motion preference.
 *
 * "now" on the graph is worked out here, on the server, when the page is
 * built, like the golden spiral in §3.
 */

// Contact, as in §4: the email address, LinkedIn and GitHub (with the
// GitHub user name after it).
const contact = ["Email", "LinkedIn", "GitHub"].flatMap((label) =>
  references
    .filter((r) => r.label === label)
    .map((r) => ({
      text: label === "Email" ? r.text : label,
      href: r.href,
      note: label === "GitHub" ? r.text.split("/").pop() : undefined,
    })),
);

// The two ways on, as big words; a red pen line draws under on hover.
function HeroLink({
  href,
  arrow,
  note,
  children,
  external,
}: {
  href: string;
  arrow: string;
  note: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className="hero-link"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="hero-link-words">
        {children}
        <span aria-hidden className="ml-2 text-margin">
          {arrow}
        </span>
      </span>
      <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none">
        <path pathLength={1} d="M2 9 C 60 3, 140 12, 200 6 S 280 4, 298 8" />
      </svg>
      <small className="hero-link-note">{note}</small>
    </a>
  );
}

export default function Hero() {
  const now = decimalYear(new Date());

  return (
    <section
      id="top"
      className="hero relative px-6 pb-12 pt-24 md:pt-28 lg:px-[11.5625rem]"
    >
      <div
        aria-hidden
        className="hero-paper graph-paper pointer-events-none absolute inset-0"
      />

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

        {/* After the figure: the two ways on, then the figure's key. */}
        <div className="hero-actions mt-14 flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-12">
          <HeroLink href="#projects" arrow="↓" note="§2 Theorems">
            See the projects
          </HeroLink>
          <HeroLink href={profile.cv} arrow="↗" note="PDF" external>
            Open my CV
          </HeroLink>
        </div>

        <FrontMatter
          className="mt-12"
          fields={[
            { ...frontMatter[0], marker: "now" },
            { ...frontMatter[1], marker: "next" },
            { label: "Contact", marker: "pen", links: contact },
          ]}
        />
      </div>
    </section>
  );
}
