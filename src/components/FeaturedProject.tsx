import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import type { GalleryShot, ProjectItem } from "./Database";
import ExternalLink from "./ExternalLink";
import TagList from "./TagList";

function Caption({ shot }: { shot: GalleryShot }) {
  return (
    <figcaption className="hidden md:block">
      <span className="block text-sm font-bold">{shot.caption}</span>
      <span className="block text-sm leading-snug text-ink-muted">
        {shot.note}
      </span>
    </figcaption>
  );
}

/* Web screenshots open full size, since their text is small on a phone */
function WebShot({ shot, className }: { shot: GalleryShot; className: string }) {
  return (
    <figure className={`flex-col gap-3 ${className}`}>
      <a
        href={shot.src}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-xl border-2 border-ink bg-white shadow-hard transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1"
      >
        <span
          aria-hidden="true"
          className="flex gap-1.5 border-b-2 border-ink px-3 py-2"
        >
          <span className="size-2 rounded-full bg-ink" />
          <span className="size-2 rounded-full bg-ink/50" />
          <span className="size-2 rounded-full bg-ink/25" />
        </span>
        <img
          src={shot.src}
          alt={shot.alt}
          width={1340}
          height={640}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </a>
      <Caption shot={shot} />
    </figure>
  );
}

/* On phones the two screens overlap as one picture; from tablet up they get captions */
function PhoneShots({ shots }: { shots: GalleryShot[] }) {
  return (
    <div className="flex justify-center md:grid md:grid-cols-2 md:gap-8">
      {shots.map((shot) => (
        <figure
          key={shot.src}
          className="flex w-[46%] flex-col gap-3 transition-transform duration-300 ease-out nth-2:mt-8 nth-2:-ml-3 nth-2:rotate-3 md:w-auto md:nth-2:mt-12 md:nth-2:ml-0 md:nth-2:rotate-0 md:motion-safe:hover:-translate-y-1.5"
        >
          <div className="overflow-hidden rounded-[22px] border-4 border-ink bg-white shadow-hard md:rounded-[28px] md:border-[6px]">
            <img
              src={shot.src}
              alt={shot.alt}
              width={720}
              height={1612}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="block h-auto w-full"
            />
          </div>
          <Caption shot={shot} />
        </figure>
      ))}
    </div>
  );
}

export default function FeaturedProject({
  item,
  flip = false,
}: {
  item: ProjectItem;
  flip?: boolean;
}) {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState(false);
  const detailsId = `${item.id}-details`;
  const [lead, ...rest] = item.story;
  const web = item.gallery?.filter((shot) => shot.kind === "web") ?? [];
  const phones = item.gallery?.filter((shot) => shot.kind === "phone") ?? [];

  return (
    <article
      ref={ref}
      className="grid items-center gap-7 border-t border-ink/20 py-10 md:gap-10 md:py-14 lg:grid-cols-2 lg:gap-16"
    >
      <div className={`flex min-w-0 flex-col ${flip ? "lg:order-2" : ""}`}>
        <p className="w-fit rounded-md border border-ink bg-white px-2.5 py-1 text-xs font-extrabold tracking-wide uppercase">
          {item.status}
        </p>
        <h3 className="mt-3 text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
          {item.name}
        </h3>
        <p className="mt-2 text-sm font-bold text-ink-muted">{item.role}</p>
        <p className="mt-3 text-lg leading-snug text-ink-soft md:hidden">
          {item.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 md:order-last md:mt-8 md:gap-4">
          {item.links.map((link) => (
            <ExternalLink
              key={link.href}
              link={link}
              variant={
                link.href.includes("github.com") ? "secondary" : "primary"
              }
              className="max-md:!px-3.5 max-md:!py-2.5 max-md:text-sm"
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={detailsId}
          className="mt-3 w-fit cursor-pointer py-2 text-sm font-bold underline decoration-2 underline-offset-4 md:hidden"
        >
          {open ? "Hide details" : "Read the full story"}
          <span className="sr-only"> about {item.name}</span>
        </button>
        <div id={detailsId} className={open ? "block" : "hidden md:block"}>
          <div className="mt-6 border border-ink/20 bg-white px-4 py-3">
            <h4 className="text-base leading-snug font-extrabold tracking-tight text-ink">
              {lead.label}
            </h4>
            <p className="mt-1.5 leading-snug font-semibold text-ink">
              {lead.text}
            </p>
          </div>
          {rest.map((part) => (
            <div key={part.label} className="mt-5">
              <h4 className="text-base leading-snug font-extrabold tracking-tight text-ink">
                {part.label}
              </h4>
              <p className="mt-1.5 text-lg leading-relaxed text-ink-soft">
                {part.text}
              </p>
            </div>
          ))}
          {item.tags && (
            <div className="mt-6">
              <TagList tags={item.tags} />
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[540px] min-w-0 space-y-8">
        {/* Web first; on narrow screens only the first web picture shows */}
        {web.map((shot, index) => (
          <WebShot
            key={shot.src}
            shot={shot}
            className={index === 0 ? "flex" : "hidden md:flex"}
          />
        ))}
        {phones.length > 0 && <PhoneShots shots={phones} />}
      </div>
    </article>
  );
}
