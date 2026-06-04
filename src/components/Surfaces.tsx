import Image from "next/image";
import { Reveal } from "./Reveal";
import { SURFACES } from "./site-data";

export function Surfaces() {
  return (
    <section id="surfaces" className="bg-ink py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-ember">
                What we surface
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
                One material. Endless places it belongs.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-cream/70">
              Every surface is custom-blended on-site and hand-finished for a
              seamless, pour-in-place result.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {SURFACES.map((surface, i) => (
            <Reveal key={surface.id} delay={i * 0.08}>
              <article className="group relative h-[420px] overflow-hidden rounded-3xl sm:h-[460px]">
                <Image
                  src={surface.image}
                  alt={surface.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-between p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg text-cream/70">
                      {surface.index}
                    </span>
                    <span className="rounded-full border border-cream/30 px-3 py-1 text-xs font-medium uppercase tracking-wider text-cream/90 backdrop-blur-sm">
                      {surface.kicker}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl font-semibold sm:text-4xl">
                      {surface.title}
                    </h3>
                    <p className="mt-3 max-w-md text-cream/80">
                      {surface.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {surface.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-cream/10 px-3 py-1 text-xs font-medium text-cream/90 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
