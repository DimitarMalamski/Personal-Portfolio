import CopyButton from "@/features/references/CopyButton";

/*
 * §4's references as rows: the number, a small icon drawn in pen, the
 * title with where it goes underneath, and an arrow. The whole row is one
 * link (a stretched link: the title's ::after covers the row), so the
 * Email row's copy button can sit above it without one interactive
 * element inside another. Hover or focus draws a wavy pen underline.
 */

export type Reference = {
  label: string;
  title: string;
  text: string;
  href: string;
  /** Said instead of the label, on the row that is the quickest way. */
  note?: string;
  /** Otherwise picked from where it goes (see refIcon). */
  icon?: RefIcon;
};

export type RefIcon = "code" | "person" | "mail" | "page";

/** Our own line drawings, not brand logos. */
const icons: Record<RefIcon, React.ReactNode> = {
  code: <path d="M10 9 4 15l6 6M20 9l6 6-6 6M17 6l-4 18" />,
  person: (
    <>
      <circle cx="15" cy="10" r="5" />
      <path d="M5 26c1-6 5-9 10-9s9 3 10 9" />
    </>
  ),
  mail: (
    <>
      <rect x="4" y="7" width="22" height="16" rx="1" />
      <path d="m4 8 11 9 11-9" />
    </>
  ),
  page: (
    <>
      <path d="M8 4h10l6 6v16H8z" />
      <path d="M18 4v6h6M11 15h9M11 19h9M11 23h6" />
    </>
  ),
};

/** Which icon a reference gets, from where it goes. */
function refIcon(ref: Reference): RefIcon {
  if (ref.icon) return ref.icon;
  if (ref.href.startsWith("mailto:")) return "mail";
  if (ref.href.endsWith(".pdf")) return "page";
  if (ref.href.includes("linkedin.com")) return "person";
  return "code";
}

export default function ReferenceRows({
  refs,
  copy = true,
}: {
  refs: Reference[];
  /** The Email row's copy button (off for examples). */
  copy?: boolean;
}) {
  return (
    <ol className="ref-rows">
      {refs.map((ref, i) => {
        const email = ref.href.startsWith("mailto:");
        // The link's name says where it goes: "Projects and source code,
        // GitHub"; for the email, the address itself.
        const where = email ? ref.text : ref.label;
        return (
          <li
            key={ref.href}
            className="ref-row"
            data-quick={ref.note ? "" : undefined}
          >
            <span className="ref-num tabular">[{i + 1}]</span>
            <svg aria-hidden className="ref-icon" viewBox="0 0 30 30">
              {icons[refIcon(ref)]}
            </svg>
            <span className="ref-text">
              <a
                href={ref.href}
                aria-label={`${ref.title}, ${where}`}
                className="ref-link"
              >
                <i>{ref.title}</i>
              </a>
              <span aria-hidden className="ref-sub">
                {ref.note ?? ref.label} ·{" "}
                <span className="ref-where">{ref.text}</span>
              </span>
              <svg
                aria-hidden
                className="ref-ul"
                viewBox="0 0 400 10"
                preserveAspectRatio="none"
              >
                <path d="M0 6 C 80 2, 160 9, 240 5 S 360 3, 400 6" />
              </svg>
            </span>
            <span className="ref-end">
              {copy && email && (
                <CopyButton text={ref.text} label="Copy the address" hand />
              )}
              <span aria-hidden className="ref-go">
                →
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
