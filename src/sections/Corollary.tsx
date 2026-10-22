import MarginDoodle from "@/components/MarginDoodle";
import MarginNote from "@/components/MarginNote";
import { PaperSection, Statement } from "@/components/Paper";
import { corollary } from "@/data/profile";

export default function Corollary() {
  return (
    <PaperSection id="corollary" number={3} title="Corollary">
      <Statement kind="Corollary" number="3.1" italic>
        <MarginNote>the plan!</MarginNote>
        Next: {corollary.next},
        where the circles get closer to the hardware.
      </Statement>
      <p className="relative">
        <MarginDoodle kind="curve" className="-top-2" />
        <i>Proof sketch.</i> {corollary.graduation}. In the meantime I am
        self-studying calculus for the TU Delft bridging programme and learning
        Dutch.
      </p>
    </PaperSection>
  );
}
