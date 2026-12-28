import { proof } from "./Database";

export default function ProofRow() {
  return (
    <section aria-label="Highlights" className="md:bg-ink md:text-paper">
      <ul className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-3 px-5 py-2 sm:px-10 md:gap-x-6 md:gap-y-8 md:py-9 lg:grid-cols-4">
        {proof.map(({ value, label }) => (
          <li
            key={label}
            className="border border-ink bg-white px-3 py-3 shadow-hard-sm odd:-rotate-1 even:rotate-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:odd:rotate-0 md:even:rotate-0"
          >
            <span className="block font-display text-3xl leading-none font-extrabold tracking-tight md:text-5xl">
              {value}
            </span>
            <span className="mt-1.5 block max-w-[16rem] text-[13px] leading-snug font-semibold text-ink-soft md:mt-2 md:text-sm md:text-paper/80">
              {label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
