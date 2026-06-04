import { NAV_LINKS } from "./site-data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Logo className="h-9 w-9 text-ember" />
              <span className="font-display text-xl font-semibold">
                Rubber Pros
              </span>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed text-cream/70">
              Premium poured rubber surfacing for homes, playgrounds, courts,
              and community spaces across the Prairies and beyond.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/50">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/80 transition-colors hover:text-ember"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/50">
              Get in touch
            </h4>
            <ul className="mt-5 space-y-3 text-cream/80">
              <li>
                <a href="tel:+18005550123" className="transition-colors hover:text-ember">
                  1-800-555-0123
                </a>
              </li>
              <li>
                <a href="mailto:hello@rubberpros.ca" className="transition-colors hover:text-ember">
                  hello@rubberpros.ca
                </a>
              </li>
              <li className="text-cream/60">Serving AB · SK · MB</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-sm text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Rubber Pros. All rights reserved.</p>
          <p>5-year workmanship warranty · 100% recycled materials</p>
        </div>
      </div>
    </footer>
  );
}
