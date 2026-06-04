"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";

const SWATCHES = [
  { name: "Yellow", hex: "#bf870e" },
  { name: "White", hex: "#af9e9b" },
  { name: "Traffic Red", hex: "#bb2632" },
  { name: "Teal", hex: "#67958f" },
  { name: "Sky Blue", hex: "#07448c" },
  { name: "Royal Blue", hex: "#0b2465" },
  { name: "Reseda Green", hex: "#414f35" },
  { name: "Purple", hex: "#432270" },
  { name: "Pink", hex: "#a2295a" },
  { name: "Orange", hex: "#c0440d" },
  { name: "Medium Grey", hex: "#61565a" },
  { name: "May Green", hex: "#408154" },
  { name: "Light Grey", hex: "#988585" },
  { name: "Light Blue", hex: "#0f5d91" },
  { name: "Iron Grey", hex: "#2f282e" },
  { name: "Dark Red", hex: "#76251f" },
  { name: "Cream", hex: "#b29277" },
  { name: "Brown", hex: "#855c44" },
  { name: "Black", hex: "#262229" },
  { name: "Beige", hex: "#a97a3e" },
];

const float = {
  animate: { y: [0, -14, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
};

export function Designer() {
  return (
    <section id="designer" className="overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        {/* Floating device composition */}
        <Reveal>
          <div className="relative mx-auto h-[420px] w-full max-w-[560px] sm:h-[480px]">
            {/* Laptop */}
            <motion.div
              animate={float.animate}
              transition={float.transition}
              className="absolute bottom-0 left-1/2 w-[88%] -translate-x-1/2"
            >
              <div className="rounded-[18px] border-[6px] border-[#1d1d1f] bg-[#1d1d1f] shadow-soft">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[10px]">
                  <Image
                    src="/images/hero.png"
                    alt="Rubber paved driveway preview"
                    fill
                    sizes="(max-width: 1024px) 90vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="relative mx-auto h-3.5 w-[112%] -translate-x-[5%] rounded-b-2xl bg-gradient-to-b from-[#c7c9cc] to-[#9aa0a6]">
                <div className="absolute left-1/2 top-0 h-1.5 w-16 -translate-x-1/2 rounded-b-md bg-[#7d8186]" />
              </div>
            </motion.div>

            {/* Floating designer tool card */}
            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute -top-2 right-0 z-10 w-[68%] max-w-[300px] rounded-2xl bg-white p-4 shadow-[0_30px_70px_-30px_rgba(22,19,15,0.55)] ring-1 ring-ink/5"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <div className="font-display text-sm font-semibold text-ink">
                    Project Designer
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-ink/50">
                    Pick your blend
                  </div>
                </div>
                <span className="h-2 w-2 rounded-full bg-ember" />
              </div>

              <div className="flex gap-3">
                <div className="grid grid-cols-4 gap-1.5">
                  {SWATCHES.map((c, i) => (
                    <span
                      key={c.name}
                      title={c.name}
                      className={`h-5 w-5 rounded-full ring-1 ring-black/10 ${
                        i === 9 ? "outline outline-2 outline-offset-1 outline-ember" : ""
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
                <div className="relative w-[42%] shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src="/images/residential.png"
                    alt="Surface colour preview"
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="mt-3 rounded-lg bg-ember px-3 py-2 text-center text-xs font-semibold text-cream">
                Get your quote
              </div>
            </motion.div>

            {/* Floating photo chip */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="absolute left-0 top-20 z-10 hidden w-[40%] max-w-[180px] overflow-hidden rounded-xl shadow-card ring-1 ring-ink/5 sm:block"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/residential.png"
                  alt="Completed driveway"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="lg:pl-6">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-ember">
              Plan it your way
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
              Project Designer
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              Take the guesswork out of the equation and bring your ideas one
              step closer to reality. Mix colours, preview your surface, and
              send your concept straight to our team for pricing and a
              consultation.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-semibold text-cream transition-colors hover:bg-ember"
            >
              Design now
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
