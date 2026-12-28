import { Download, Mail } from "lucide-react";
import Achievements from "./components/Achievements";
import {
  community,
  EMAIL,
  experience,
  projects,
  RESUME_URL,
  socials,
} from "./components/Database";
import ExperienceCard from "./components/ExperienceCard";
import ExternalLink from "./components/ExternalLink";
import FeaturedProject from "./components/FeaturedProject";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowIWork from "./components/HowIWork";
import ProjectCard from "./components/ProjectCard";
import ProofRow from "./components/ProofRow";
import Reveal from "./components/Reveal";
import SectionHeading from "./components/SectionHeading";
import Skills from "./components/Skills";

const sectionClass =
  "mx-auto w-full max-w-7xl scroll-mt-20 px-5 pb-20 sm:px-10";

const featured = projects.filter((item) => item.gallery);
const others = projects.filter((item) => !item.gallery);

function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <ProofRow />

        <section id="projects" className={`${sectionClass} pt-16`}>
          <SectionHeading>Work</SectionHeading>
          <p className="mt-3 mb-8 max-w-xl text-ink-soft md:mt-4 md:mb-10 md:text-lg">
            Products I have built, and what each one taught me about the people
            using it.
          </p>

          {featured.map((item, index) => (
            <FeaturedProject key={item.id} item={item} flip={index % 2 === 1} />
          ))}

          <ul className="grid gap-6 border-t border-ink/20 pt-10 md:grid-cols-2 md:gap-8 md:pt-14">
            {others.map((item, index) => (
              <li key={item.id} className="flex">
                <ProjectCard item={item} index={index} />
              </li>
            ))}
          </ul>
        </section>

        <HowIWork />
        <Achievements />

        <section id="experience" className={sectionClass}>
          <SectionHeading>Experience</SectionHeading>
          <div className="mt-8 space-y-8">
            {experience.map((item) => (
              <ExperienceCard item={item} key={item.id} />
            ))}
          </div>
          <Reveal className="mt-8 border-t border-ink/20 pt-5">
            <p className="leading-relaxed text-ink-soft">
              <strong className="font-extrabold text-ink">
                Community: {community.role}, {community.company}
              </strong>{" "}
              · {community.location} · {community.period}.{" "}
              {community.highlights[0]}
            </p>
          </Reveal>
        </section>

        <Skills />

        <section id="about" className={sectionClass}>
          <SectionHeading>About</SectionHeading>
          <Reveal className="mt-8 grid items-start gap-10 border-t border-ink/20 pt-8 lg:grid-cols-[1fr_300px] lg:gap-16">
            <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
              <p className="font-display text-2xl leading-snug font-extrabold tracking-tight text-balance text-ink sm:text-3xl">
                Good software is not just built with code. It is built from the
                decisions around it.
              </p>
              <p className="text-xl leading-snug font-semibold text-ink">
                I am a mobile and full-stack engineer in Ibadan, Nigeria. I
                build with React Native and TypeScript on the front, and
                Node.js, Express, Prisma and PostgreSQL behind it, and I care
                about how systems behave in production, not just how they look
                in a demo.
              </p>
              <p>
                Ojiva started with a question about why families go along with
                immunisation without understanding it. Ordvy started with
                watching small businesses try to sell through WhatsApp chats
                that were never built for selling. Both times, the product got
                better when I stopped asking what to build and started asking
                what was actually hard for the person using it.
              </p>
            </div>
            <aside
              aria-labelledby="education-title"
              className="border border-ink bg-white p-5 shadow-hard"
            >
              <h3
                id="education-title"
                className="text-base leading-snug font-extrabold tracking-tight text-ink"
              >
                Education
              </h3>
              <p className="mt-3 font-extrabold leading-snug">
                Ladoke Akintola University of Technology (LAUTECH)
              </p>
              <p className="mt-1 text-ink-soft">BTech, Computer Engineering</p>
              <p className="mt-3 text-sm font-bold text-ink-muted">
                In progress · Convocation expected April 2027
              </p>
            </aside>
          </Reveal>
        </section>

        <section id="contact" className={`${sectionClass} pb-24`}>
          <Reveal className="grid items-end gap-10 border-t border-ink/20 pt-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <h2 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl">
              If you are building products that value thoughtful engineering and
              product thinking, I would love to connect.
            </h2>
            <div className="flex flex-col items-start gap-5">
              <p className="text-sm font-bold">
                Open to remote and hybrid roles: mobile, backend, frontend and
                web. Based in Ibadan, Nigeria.
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex max-w-full items-center gap-3 rounded-md bg-ink px-5 py-4 font-bold break-all text-white shadow-hard transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-hard-sm sm:text-lg"
              >
                <Mail aria-hidden="true" className="size-5 shrink-0" />
                {EMAIL}
              </a>
              <a
                href={RESUME_URL}
                download
                className="inline-flex items-center gap-2 rounded-md border border-ink bg-white px-5 py-3 font-bold shadow-hard-sm transition-transform hover:translate-x-px hover:translate-y-px hover:shadow-none"
              >
                Download resume
                <Download aria-hidden="true" className="size-4" />
              </a>
              <ul className="flex flex-wrap gap-x-6">
                {socials.map((link) => (
                  <li key={link.href}>
                    <ExternalLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-grid bg-paper/90 px-5 py-8 text-center sm:px-10">
        <p className="text-sm font-bold">
          Designed and built by Mercy Ojogo · Nigeria
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          Copyright 2026 Mercy Ojogo. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default App;
