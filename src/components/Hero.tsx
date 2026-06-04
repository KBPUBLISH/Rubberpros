"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SURFACES } from "./site-data";

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((v) => (v + 1) % SURFACES.length),
      4500
    );
    return () => clearInterval(id);
  }, []);

  const surface = SURFACES[active];

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-ink">
      <AnimatePresence>
        <motion.div
          key={surface.id}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.1 }, scale: { duration: 6 } }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={surface.image}
            alt={surface.title}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-ember" />
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-cream/80">
            Seamless Rubber Surfacing
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-cream text-balance sm:text-7xl lg:text-[5.5rem]"
        >
          Surfaces that
          <span className="italic text-ember"> perform</span>,
          <br className="hidden sm:block" /> built to last.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80"
        >
          We pour beautiful, slip-resistant rubber surfacing over your existing
          driveway, deck, playground, or court — no demolition required.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="group rounded-full bg-ember px-7 py-3.5 text-base font-semibold text-cream transition-all hover:bg-clay"
          >
            Get a free quote
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#surfaces"
            className="rounded-full border border-cream/30 px-7 py-3.5 text-base font-semibold text-cream backdrop-blur-sm transition-all hover:border-cream hover:bg-cream/10"
          >
            Explore surfaces
          </a>
        </motion.div>

        {/* Rotating category ticker */}
        <div className="mt-14 flex items-end justify-between border-t border-cream/15 pt-6">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-2xl text-ember">
              {surface.index}
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={surface.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="font-display text-xl text-cream sm:text-2xl"
              >
                {surface.kicker}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="flex gap-2">
            {SURFACES.map((s, i) => (
              <button
                key={s.id}
                aria-label={s.kicker}
                onClick={() => setActive(i)}
                className="group relative h-1.5 w-10 overflow-hidden rounded-full bg-cream/25"
              >
                {i === active && (
                  <motion.span
                    layoutId="hero-progress"
                    className="absolute inset-0 rounded-full bg-ember"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
