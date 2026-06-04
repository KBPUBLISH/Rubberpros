const ITEMS = [
  "100% Recycled Rubber",
  "Slip-Resistant",
  "Freeze-Thaw Proof",
  "No Tear-Out",
  "Custom Colours",
  "5-Year Warranty",
  "Eco-Friendly",
  "Low Maintenance",
];

export function Marquee() {
  return (
    <div className="border-y border-ink/10 bg-ink py-5 text-cream">
      <div className="flex overflow-hidden">
        <div className="marquee flex shrink-0 items-center gap-10 pr-10">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="whitespace-nowrap font-display text-lg italic tracking-wide text-cream/90">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
