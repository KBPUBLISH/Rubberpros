import { Reveal } from "./Reveal";
import { STATS } from "./site-data";

export function Intro() {
  return (
    <section className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-ember">
                Who we are
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
                A smarter surface, poured by people who sweat the details.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft">
                Rubber Pros turns worn-out concrete and asphalt into smooth,
                resilient rubber surfaces that look incredible and hold up to
                everything Canadian weather throws at them. Every project is
                installed by our own certified crew — never subcontracted — so
                the finish you see is the finish we stand behind.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
                From a family driveway to a city playground, we treat your
                surface like it&rsquo;s our own.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 shadow-card">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-cream-deep p-7 sm:p-9"
                  >
                    <div className="font-display text-4xl font-semibold text-ember sm:text-5xl">
                      {stat.value}
                    </div>
                    <div className="mt-2 text-sm font-medium uppercase tracking-wide text-ink-soft">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
