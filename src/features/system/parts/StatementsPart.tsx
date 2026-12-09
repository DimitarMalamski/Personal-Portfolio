import BigName from "@/features/hero/BigName";
import CitePreview from "@/components/CitePreview";
import FrontMatter from "@/features/hero/FrontMatter";
import { Qed, Statement } from "@/components/Paper";
import { NAME_K } from "../examples";
import Part from "../Part";

/** N.3. Statements. */
export default function StatementsPart() {
  return (
    <Part id="statements" number="N.3" title="Statements">
      <p>
        The paper vocabulary. Labels hang in the margin on large
        screens and run inline on small ones.
      </p>
      <Statement kind="Definition" number="N.1">
        A definition says what something is.
      </Statement>
      <Statement kind="Theorem" number="N.2" name="example" italic>
        A theorem states a lesson in one sentence, set in italics.
      </Statement>
      <Statement kind="Lemma" number="N.3" name="example">
        A lemma is a smaller result that supports the others.
      </Statement>
      <div>
        <p>
          <i>Proof.</i> What was done and measured, in a few short
          sentences, ending with the square. <Qed />
        </p>
      </div>
      <Statement kind="Remark" number="N.4">
        A remark adds a side note.
      </Statement>
      <div>
        <Statement kind="Problem" number="N.5" name="example">
          A problem is still open but certain, set upright.
        </Statement>
        <p className="mt-1 text-[0.9375rem] text-graphite">
          <span className="smallcaps">Status</span> One line on where
          it stands.
        </p>
      </div>
      <div>
        <Statement kind="Conjecture" number="N.6" name="example" italic>
          A conjecture is only a plan, set in italics.
        </Statement>
        <p className="mt-1 text-[0.9375rem] text-graphite">
          <span className="smallcaps">Status</span> Says plainly that
          it is not certain.
        </p>
      </div>
      <p className="text-[0.9375rem] text-graphite">
        Cross-references cite like a paper: from{" "}
        <CitePreview
          href="#statements"
          cited={{
            heading: "Theorem N.2 (example)",
            text: "A theorem states a lesson in one sentence, set in italics.",
            italic: true,
          }}
          className="cite underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink"
        >
          Theorem N.2
        </CitePreview>{" "}
        (example). Point at the reference, or focus it with the Tab
        key, to see the cited statement on a slip.
      </p>
      <p id="big-name">
        <i>The title.</i> The first screen starts with the name, set
        so large it fills the column, on a red rule; its letters rise
        from below the rule as the page opens.
      </p>
      <BigName as="p" name="Title on a rule" k={NAME_K} />
      <p id="front-matter">
        <i>Front matter.</i> After Figure 0, as its key: a few
        labelled fields that read in two seconds, each with its mark
        from the graph; links numbered like references.
      </p>
      <FrontMatter
        fields={[
          {
            label: "Now",
            marker: "now",
            text: "What is happening at the moment",
          },
          {
            label: "Next",
            marker: "next",
            text: "What is still to come, and when",
          },
          {
            label: "Contact",
            marker: "pen",
            links: [
              { text: "One link", href: "#front-matter" },
              {
                text: "Another",
                href: "#front-matter-2",
                note: "a note",
              },
            ],
          },
        ]}
      />
    </Part>
  );
}
