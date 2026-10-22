import Image from "next/image";
import { PaperSection, Statement } from "@/components/Paper";
import { now, personal, profile, skills } from "@/data/profile";

export default function Definition() {
  return (
    <PaperSection id="definition" number={1} title="Definition">
      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start">
        <Statement kind="Definition" number="1.1">
          <i>{profile.name}</i> is a software engineering student in
          Eindhoven: drawing lessons as a kid, a mathematics high school, and
          computers as the place where the two meet.
        </Statement>
        <Image
          src="/me.jpg"
          alt={`Portrait of ${profile.name}`}
          width={112}
          height={140}
          className="h-[140px] w-[112px] shrink-0 rounded-lg object-cover grayscale-[15%]"
        />
      </div>

      <Statement kind="Remark" number="1.2" name="how he got here">
I went to the mathematics high school “Academic Sergey Pavlovich
        Korolyov” in Blagoevgrad, Bulgaria (2019 – 2024). In 2021 I started
        SoftUni alongside high school; both gave me a diploma, each Excellent
        6.00 / 6.00. Since September 2024 I study for a Bachelor of ICT at
        Fontys in Eindhoven, with graduation expected in June 2028.
      </Statement>

      <div
        className="graph-paper rounded-xl border border-rule p-6 font-sans text-base"
        aria-labelledby="now-title"
        role="group"
      >
        <p
          id="now-title"
          className="serif mb-4 text-lg font-bold text-ink"
        >
          Note 1.3 <span className="font-normal">(now)</span>.
        </p>
        <dl className="grid gap-3 sm:grid-cols-[7rem_1fr]">
          {now.map((item) => (
            <div key={item.label} className="contents">
              <dt className="text-sm uppercase tracking-wider text-trace">
                {item.label}
              </dt>
              <dd className="text-ink/90">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Statement kind="Notation" number="1.4" name="tools">
        <span className="mt-3 block font-sans text-base not-italic">
          {Object.entries(skills).map(([group, items]) => (
            <span key={group} className="mt-2 block">
              <span className="text-muted">{group}: </span>
              {items.join(", ")}
            </span>
          ))}
        </span>
      </Statement>

      <Statement kind="Remark" number="1.5" name="outside code">
        {personal.join(", ")}. Fashion is where the Runway project came from.
        From Bulgaria, now living in Eindhoven.
      </Statement>
    </PaperSection>
  );
}
