import NameFit from "@/features/hero/NameFit";

/*
 * The name, set so large it fills its column exactly, on a red rule (spec
 * 0008). Each letter is its own span so it can rise from below the rule;
 * screen readers and search engines get the whole name once, as text.
 *
 * The size is in container units (`--name-k` is the name's width in em), so
 * it fits at every width without JavaScript; NameFit measures it once the
 * page runs and corrects `--name-k` for whichever font is showing.
 */
export default function BigName({
  name,
  k,
  as: Tag = "h1",
  className = "",
}: {
  name: string;
  /** The text's width in em, if it is not the hero's name (globals.css). */
  k?: number;
  /** `p` for an example that must not be the page's heading. */
  as?: "h1" | "p";
  className?: string;
}) {
  const letters = [...name];
  return (
    <div className={`big-name-box ${className}`}>
      <Tag
        className="big-name"
        style={k ? ({ "--name-k": k } as React.CSSProperties) : undefined}
      >
        <span className="sr-only">{name}</span>
        <span aria-hidden className="big-name-letters">
          {letters.map((c, i) => (
            <span
              key={i}
              className="big-name-letter"
              style={{ "--i": i } as React.CSSProperties}
            >
              {c === " " ? " " : c}
            </span>
          ))}
        </span>
      </Tag>
      <NameFit />
    </div>
  );
}
