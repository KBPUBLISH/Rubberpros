import { Reveal } from "./Reveal";
import { PROCESS } from "./site-data";

export function Process() {
  return (
    <section id="process" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-ember">
              How it works
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
              From first call to final pour in four steps.
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PROCESS.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.1}>
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl font-semibold text-sand">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-ink/15" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
