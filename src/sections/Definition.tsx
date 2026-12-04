import Image from "next/image";
import MarginDoodle from "@/components/MarginDoodle";
import { Circled } from "@/components/Marked";
import { PaperSection, Statement } from "@/components/Paper";
import { now, personal, profile, skills } from "@/data/profile";

export default function Definition() {
  return (
    <PaperSection id="definition" number={1} title="Definition">
      <div className="relative flex flex-col-reverse gap-8 sm:flex-row sm:items-start">
        <MarginDoodle kind="venn" />
        <Statement kind="Definition" number="1.1">
          <i>{profile.name}</i> is a software engineering student in
          Eindhoven: drawing lessons as a kid, a mathematics high school, and
          computers as the place where the two meet.
        </Statement>
        {/* A polaroid taped into the notebook. */}
        <figure className="polaroid mt-2 shrink-0 self-start">
          <span aria-hidden className="tape" />
          <Image
            src="/me.jpg"
            alt={`Portrait of ${profile.name}`}
            width={112}
            height={136}
            className="h-[136px] w-[112px] object-cover grayscale-[15%]"
          />
          <figcaption>that&apos;s me!</figcaption>
        </figure>
      </div>

      <Statement kind="Remark" number="1.2" name="how I got here">
        I went to the mathematics high school “Academic Sergey Pavlovich
        Korolyov” in Blagoevgrad, Bulgaria (2019 – 2024), and finished with
        5.96 / 6.00. In 2021 I started SoftUni alongside high school and
        finished it with two diplomas, in 2024 and 2026, each{" "}
        <Circled>Excellent 6.00 / 6.00</Circled>. Since September 2024 I study
        for a Bachelor of ICT at Fontys in Eindhoven, with graduation expected
        in June 2028.
      </Statement>

      <Statement kind="Note" number="1.3" name="now" block>
        {/* A sticky note stuck on the page. */}
        <div className="sticky-note mt-1">
          <p className="sticky-title">right now</p>
          <dl className="grid gap-x-5 gap-y-1 sm:grid-cols-[6rem_1fr]">
            {now.map((item) => (
              <div key={item.label} className="contents">
                <dt className="smallcaps mt-2 sm:mt-0">{item.label}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Statement>

      <Statement kind="Notation" number="1.4" name="tools" block>
        <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[6.5rem_1fr]">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="contents">
              <dt className="smallcaps mt-2 text-graphite sm:mt-0">{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Statement>

      <Statement kind="Remark" number="1.5" name="outside code">
        {personal.join(", ")}. Fashion is where the Runway project came from.
        From Bulgaria, now living in Eindhoven.
      </Statement>
    </PaperSection>
  );
}
