import { Reveal } from "./Reveal";

export function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-cream sm:py-32">
      <div className="grain absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="mb-8 flex justify-center gap-1 text-ember">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7L12 2Z" />
              </svg>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <blockquote className="font-display text-2xl font-medium leading-snug text-cream text-balance sm:text-4xl sm:leading-snug">
            &ldquo;Rubber Pros resurfaced our cracked driveway in two days and it
            looks better than the day the house was built. Three winters later —
            not a single crack.&rdquo;
          </blockquote>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10">
            <div className="font-semibold text-cream">Dana &amp; Mark Sullivan</div>
            <div className="text-sm text-cream/60">Homeowners, Calgary AB</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
