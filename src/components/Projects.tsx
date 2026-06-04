import Image from "next/image";
import { Reveal } from "./Reveal";
import { PROJECTS } from "./site-data";

export function Projects() {
  return (
    <section id="projects" className="bg-cream-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-ember">
                Recent work
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
                Surfaces we&rsquo;re proud to stand on.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              Start your project
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.name} delay={(i % 4) * 0.08}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink backdrop-blur">
                    {project.type}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-ink-soft">{project.location}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
