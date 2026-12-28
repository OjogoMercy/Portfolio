import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import type { Cover, ProjectItem, Shot } from "./Database";
import ExternalLink from "./ExternalLink";
import TagList from "./TagList";

function Picture({ shot, className }: { shot: Shot; className: string }) {
  return (
    <img
      src={shot.src}
      alt={shot.alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={className}
    />
  );
}

/* Every cover is the same shape, so no project looks bigger than another */
function CoverArt({ cover }: { cover: Cover }) {
  const phone =
    "w-[30%] rounded-2xl border-4 border-ink bg-white shadow-hard-sm";

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-md border border-ink/20 bg-paper">
      {cover.kind === "web" && (
        <Picture
          shot={cover.web}
          className="size-full object-cover object-left-top"
        />
      )}
      {cover.kind === "phones" && (
        <div className="flex justify-center gap-[5%] pt-[6%]">
          <Picture shot={cover.phones[0]} className={`h-fit -rotate-3 ${phone}`} />
          <Picture shot={cover.phones[1]} className={`mt-[5%] h-fit rotate-3 ${phone}`} />
        </div>
      )}
      {cover.kind === "logo" && (
        <Picture shot={cover.logo} className="size-full object-contain p-6" />
      )}
    </div>
  );
}

export default function ProjectCard({
  item,
  index,
}: {
  item: ProjectItem;
  index: number;
}) {
  const ref = useReveal<HTMLElement>((index % 2) * 80);
  const [open, setOpen] = useState(false);
  const detailsId = `${item.id}-details`;

  return (
    <article
      ref={ref}
      className="flex w-full flex-col gap-3 border border-ink bg-white p-4 pb-5 shadow-hard"
    >
      {item.cover && <CoverArt cover={item.cover} />}

      <p className="w-fit rounded-md border border-ink px-2.5 py-1 text-xs font-extrabold tracking-wide uppercase">
        {item.status}
      </p>
      <div>
        <h3 className="text-2xl leading-tight font-extrabold tracking-tight">
          {item.name}
        </h3>
        <p className="mt-1 text-sm font-bold text-ink-muted">{item.role}</p>
      </div>
      <p className="leading-snug text-ink-soft">{item.summary}</p>

      {item.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {item.links.map((link) => (
            <ExternalLink
              key={link.href}
              link={link}
              /* Only a live product gets the solid button */
              variant={
                link.href.includes("github.com") ? "secondary" : "primary"
              }
              className="!px-4 !py-2.5 text-sm"
            />
          ))}
        </div>
      )}

      {item.story.length > 0 && (
        <>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={detailsId}
            className={`w-fit cursor-pointer py-2 text-sm font-bold underline decoration-2 underline-offset-4 ${
              item.links.length === 0 ? "mt-auto" : ""
            }`}
          >
            {open ? "Hide details" : "Read the full story"}
            <span className="sr-only"> about {item.name}</span>
          </button>
          <div id={detailsId} hidden={!open}>
            {item.story.map((part) => (
              <div key={part.label} className="mb-4">
                <h4 className="text-base leading-snug font-extrabold tracking-tight text-ink">
                  {part.label}
                </h4>
                <p className="mt-1.5 leading-relaxed text-ink-soft">
                  {part.text}
                </p>
              </div>
            ))}
            {item.tags && <TagList tags={item.tags} />}
          </div>
        </>
      )}
    </article>
  );
}
