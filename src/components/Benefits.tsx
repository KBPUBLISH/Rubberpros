import { Reveal } from "./Reveal";
import { BENEFITS } from "./site-data";

const ICONS: Record<string, React.ReactNode> = {
  "Eco-friendly": (
    <path d="M5 21c0-7 5-12 14-13-1 9-6 13-12 13m1-3c2-4 5-6 8-7" />
  ),
  "Slip-resistant": (
    <>
      <path d="M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5" />
    </>
  ),
  "Built to last": (
    <path d="M12 3l7 3v6c0 5-3 7.5-7 9-4-1.5-7-4-7-9V6l7-3Z" />
  ),
  "Low maintenance": (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m13.5-6.5-1.5 1.5M8 16l-1.5 1.5m11 0L16 16M8 8 6.5 6.5" />
    </>
  ),
  "Fully customizable": (
    <>
      <circle cx="7" cy="9" r="3" />
      <circle cx="16" cy="15" r="3" />
      <path d="M10 9h8M6 15h4" />
    </>
  ),
  "Cost-effective": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10m2.5-7.5C13.8 8.6 12.9 8 12 8c-1.5 0-2.5.9-2.5 2s1 1.7 2.5 2 2.5 1 2.5 2-1 2-2.5 2c-.9 0-1.8-.6-2.5-1.5" />
    </>
  ),
};

export function Benefits() {
  return (
    <section id="why" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-ember">
              Why rubber paving
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
              Six reasons it outlasts and outperforms.
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, i) => (
            <Reveal key={benefit.title} delay={(i % 3) * 0.08}>
              <div className="group h-full bg-cream p-8 transition-colors hover:bg-cream-deep sm:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ember/10 text-ember transition-colors group-hover:bg-ember group-hover:text-cream">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    {ICONS[benefit.title]}
                  </svg>
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  {benefit.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
