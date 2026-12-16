import Image from "next/image";
import MarginDoodle from "@/components/MarginDoodle";
import { Circled } from "@/components/Marked";
import { PaperSection, Statement } from "@/components/Paper";
import { now, profile, skills } from "@/data/profile";

export default function Definition() {
  return (
    <PaperSection id="definition" number={1} title="Definition" wide>
      {/*
       * A textbook page: the story reads down the left; the "right now"
       * note and the tools sit beside it in a sidebar that fills the space
       * to the right and stays in view while you read; on very wide screens
       * the two sit side by side. Below lg the sidebar follows the story.
       */}
      <div className="grid gap-y-12 lg:grid-cols-[minmax(0,34rem)_minmax(20rem,1fr)] lg:items-start lg:gap-x-12 xl:grid-cols-[minmax(0,40rem)_minmax(24rem,1fr)] xl:gap-x-20">
        <div className="space-y-7">
          <div className="relative flex flex-col-reverse gap-8 sm:flex-row sm:items-start">
            <MarginDoodle kind="venn" />
            <Statement kind="Definition" number="1.1">
              I&apos;m <i>Dimitar</i>, a software engineering student at Fontys
              in Eindhoven, and right now an intern at Keenfinity.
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
            <Circled>Excellent 6.00 / 6.00</Circled>. Since September 2024 I
            study for a Bachelor of ICT at Fontys in Eindhoven, with graduation
            expected in June 2028.
          </Statement>

          <Statement kind="Remark" number="1.3" name="outside code">
            When I&apos;m not coding, I&apos;m at the gym (usually in the
            morning), into fashion, music or some maths. Fashion is actually how
            Runway started. I&apos;m from Bulgaria and live in Eindhoven now.
          </Statement>
        </div>

        <aside
          aria-label="Right now, and tools"
          className="flex flex-col gap-10 lg:sticky lg:top-24 2xl:grid 2xl:grid-cols-2 2xl:items-start 2xl:gap-10"
        >
          {/* A sticky note stuck on the page. */}
          <div className="sticky-note sticky-note-wide">
            <p className="sticky-title">right now</p>
            <dl className="grid gap-x-5 gap-y-1 sm:grid-cols-[8rem_1fr] lg:grid-cols-1 xl:grid-cols-[8rem_1fr] 2xl:grid-cols-1">
              {now.map((item) => (
                <div key={item.label} className="contents">
                  <dt className="smallcaps mt-2 sm:mt-0 lg:mt-2 xl:mt-0 2xl:mt-2">
                    {item.label}
                  </dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <section aria-labelledby="tools-title" className="tools-box">
            <h3 id="tools-title" className="mb-3 text-small">
              <span className="font-bold">Notation 1.4</span>{" "}
              <i className="text-graphite">tools</i>
            </h3>
            <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[10rem_1fr] lg:grid-cols-1 lg:gap-y-0.5">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group} className="contents">
                  <dt className="smallcaps mt-2 text-graphite sm:mt-0 lg:mt-2">
                    {group}
                  </dt>
                  <dd>{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </PaperSection>
  );
}
