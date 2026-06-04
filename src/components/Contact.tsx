"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";

const SURFACE_OPTIONS = [
  "Driveway / Patio",
  "Pool Deck",
  "Playground",
  "Court / Gym",
  "Pathway / Park",
  "Something else",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-ink text-cream shadow-soft">
          <div className="grid lg:grid-cols-2">
            <div className="relative flex flex-col justify-between gap-10 p-9 sm:p-12 lg:p-14">
              <div>
                <Reveal>
                  <span className="text-sm font-semibold uppercase tracking-[0.25em] text-ember">
                    Get a free quote
                  </span>
                </Reveal>
                <Reveal delay={0.1}>
                  <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
                    Let&rsquo;s pour something that lasts.
                  </h2>
                </Reveal>
                <Reveal delay={0.15}>
                  <p className="mt-5 max-w-md text-cream/75">
                    Tell us about your space and we&rsquo;ll get back within one
                    business day with colour options and a no-obligation
                    estimate.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.2}>
                <div className="space-y-5">
                  <a
                    href="tel:+18005550123"
                    className="flex items-center gap-4 text-lg font-medium transition-colors hover:text-ember"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                        <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                      </svg>
                    </span>
                    1-800-555-0123
                  </a>
                  <a
                    href="mailto:hello@rubberpros.ca"
                    className="flex items-center gap-4 text-lg font-medium transition-colors hover:text-ember"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                    </span>
                    hello@rubberpros.ca
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="bg-cream p-9 text-ink sm:p-12 lg:p-14">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ember/15 text-ember">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-8 w-8">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold">
                    Thanks — we&rsquo;ve got it!
                  </h3>
                  <p className="mt-2 max-w-sm text-ink-soft">
                    A member of the Rubber Pros team will reach out within one
                    business day.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" name="name" placeholder="Jane Doe" required />
                    <Field
                      label="Phone"
                      name="phone"
                      type="tel"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                    required
                  />
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink">
                      Surface type
                    </label>
                    <select
                      name="surface"
                      className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-ink outline-none transition-colors focus:border-ember"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Choose one…
                      </option>
                      {SURFACE_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink">
                      Project details
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Roughly how big is the area? What are you hoping to achieve?"
                      className="w-full resize-none rounded-xl border border-ink/15 bg-cream px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-ember"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-ember px-6 py-4 text-base font-semibold text-cream transition-colors hover:bg-clay"
                  >
                    Request my free quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {required && <span className="text-ember"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-ember"
      />
    </div>
  );
}
