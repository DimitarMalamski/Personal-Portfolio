import Image from "next/image";
import { PaperSection, Statement } from "@/components/Paper";
import { now, personal, profile, skills } from "@/data/profile";

export default function Definition() {
  return (
    <PaperSection id="definition" number={1} title="Definition">
      <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start">
        <Statement kind="Definition" number="1.1">
          <i>{profile.name}</i> is a software engineering student in
          Eindhoven: drawing lessons as a kid, a mathematics high school, and
          computers as the place where the two meet.
        </Statement>
        <Image
          src="/me.jpg"
          alt={`Portrait of ${profile.name}`}
          width={104}
          height={130}
          className="h-[130px] w-[104px] shrink-0 rounded-sm object-cover grayscale-[15%]"
        />
      </div>

      <Statement kind="Remark" number="1.2" name="how I got here">
        I went to the mathematics high school “Academic Sergey Pavlovich
        Korolyov” in Blagoevgrad, Bulgaria (2019 – 2024). In 2021 I started
        SoftUni alongside high school; both gave me a diploma, each Excellent
        6.00 / 6.00. Since September 2024 I study for a Bachelor of ICT at
        Fontys in Eindhoven, with graduation expected in June 2028.
      </Statement>

      <div role="group" aria-labelledby="now-title">
        <p id="now-title">
          <span className="font-bold">Note 1.3</span> (now)
          <span className="font-bold">.</span>
        </p>
        <dl className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-[6.5rem_1fr]">
          {now.map((item) => (
            <div key={item.label} className="contents">
              <dt className="smallcaps mt-2 text-graphite sm:mt-0">
                {item.label}
              </dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div role="group" aria-labelledby="tools-title">
        <p id="tools-title">
          <span className="font-bold">Notation 1.4</span> (tools)
          <span className="font-bold">.</span>
        </p>
        <dl className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-[6.5rem_1fr]">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="contents">
              <dt className="smallcaps mt-2 text-graphite sm:mt-0">{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Statement kind="Remark" number="1.5" name="outside code">
        {personal.join(", ")}. Fashion is where the Runway project came from.
        From Bulgaria, now living in Eindhoven.
      </Statement>
    </PaperSection>
  );
}
