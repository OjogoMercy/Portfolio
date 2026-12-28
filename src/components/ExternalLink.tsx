import { ArrowUpRight } from "lucide-react";
import type { LinkItem } from "./Database";

const styles = {
  primary:
    "rounded-md bg-ink px-5 py-3 text-white shadow-hard transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-hard-sm active:scale-95",
  secondary:
    "rounded-md border border-ink bg-white px-5 py-3 shadow-hard-sm transition-transform hover:translate-x-px hover:translate-y-px hover:shadow-none active:scale-95",
  text: "py-2 underline decoration-2 underline-offset-4",
};

export default function ExternalLink({
  link,
  variant = "text",
  className = "",
}: {
  link: LinkItem;
  variant?: keyof typeof styles;
  className?: string;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex w-fit items-center gap-1.5 font-bold ${styles[variant]} ${className}`}
    >
      {link.label}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  );
}
