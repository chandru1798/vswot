const metrics = [
  "247% Avg. Organic Growth",
  "4.9/5 Client Rating",
  "850+ Keywords Ranked #1",
  "320+ Businesses Served",
  "92% Client Retention",
  "12,400+ Page 1 Rankings",
  "₹40Cr+ Tracked Client Revenue",
];

export function SignalBar() {
  const items = [...metrics, ...metrics];

  return (
    <div className="relative overflow-hidden border-y border-ink-700 bg-ink-950 py-3">
      <div
        className="flex w-max animate-marquee items-center gap-10 font-mono text-xs uppercase tracking-[0.14em] text-signal-300 sm:text-sm"
        aria-hidden="true"
      >
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-400" />
              {item}
            </span>
          </span>
        ))}
      </div>
      <span className="sr-only">
        VSWOT results: 247% average organic growth, 4.9 out of 5 client
        rating, 850+ keywords ranked number one, 320+ businesses served, 92%
        client retention.
      </span>
    </div>
  );
}
