import Part from "../Part";

/** N.7. Paper objects. */
export default function PaperObjectsPart() {
  return (
    <Part id="objects" number="N.7" title="Paper objects">
      <p>
        Taped into the notebook, they keep their own colours in dark
        mode. One or two on the whole site.
      </p>
      <div className="sticky-note">
        <p className="sticky-title">a sticky note</p>
        <p>Short lists, like what is happening right now.</p>
      </div>
    </Part>
  );
}
