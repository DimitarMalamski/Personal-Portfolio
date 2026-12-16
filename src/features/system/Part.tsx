/** A numbered part of the appendix (N.1, N.2, …), its number in the margin. */
export default function Part({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16">
      <h2
        id={`${id}-title`}
        className="relative mb-6 mt-16 text-large leading-tight sm:text-title"
      >
        <span className="mr-3 text-graphite md:absolute md:right-full md:mr-14 lg:mr-12">
          {number}
        </span>
        {title}
      </h2>
      <div className="max-w-measure space-y-6">{children}</div>
    </section>
  );
}
