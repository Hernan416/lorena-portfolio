const MARQUEE_ITEMS = [
  'CAPCUT PRO',
  'REELS VERTICALES',
  'RITMO & CORTES',
  'EDICIÓN DE VIDEO',
  'DISEÑO SONORO',
  '60 FPS · 4K VERTICAL',
];

export function RhythmMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-warm)]/75 py-3.5 backdrop-blur-[2px]"
    >
      <div className="marquee-track flex w-max items-center gap-8">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-8">
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center gap-8">
                <span className="font-timecode text-xs tracking-[0.14em] text-[var(--ink-secondary)]">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-ochre)]/75" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
