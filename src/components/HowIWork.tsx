import { principles } from "./Database";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function HowIWork() {
  return (
    <section
      id="how-i-work"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-5 pb-20 sm:px-10"
    >
      <SectionHeading>How I work</SectionHeading>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((item, index) => (
          <li key={item.title} className="flex">
            <Reveal
              delay={index * 80}
              className="w-full border border-ink/20 bg-white px-4 py-4"
            >
              <h3 className="text-base leading-snug font-extrabold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{item.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
