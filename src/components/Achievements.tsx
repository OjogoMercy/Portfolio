import { achievements } from "./Database";
import ExternalLink from "./ExternalLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-5 pb-20 sm:px-10"
    >
      <SectionHeading>Achievements</SectionHeading>
      <ol className="mt-8 grid gap-4 md:grid-cols-2">
        {achievements.map((item, index) => (
          <li key={item.id} className="flex">
            <Reveal
              delay={(index % 2) * 80}
              className="flex w-full flex-col gap-2 border border-ink bg-white p-4 shadow-hard"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="rounded-md border-2 border-ink px-2.5 py-1.5 text-xs leading-none font-extrabold tracking-wider uppercase">
                  {item.place}
                </p>
                <p className="text-sm font-bold text-ink-muted">{item.date}</p>
              </div>
              <h3 className="text-lg leading-tight font-extrabold tracking-tight">
                {item.event}
              </h3>
              <div className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  {item.text && (
                    <p className="leading-snug text-ink-soft">{item.text}</p>
                  )}
                  {item.link && <ExternalLink link={item.link} className="!py-1" />}
                </div>
                {item.image && (
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    width={112}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-24 shrink-0 rounded-md border border-ink/20 object-cover object-left-top"
                  />
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
