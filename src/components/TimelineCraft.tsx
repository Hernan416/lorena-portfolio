import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { CRAFT_STAGES } from '../data/portfolio';
import { CapCutBadge } from './CapCutBadge';

export function TimelineCraft() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.55,
  });

  const playheadLeft = useTransform(smoothProgress, [0, 1], ['4%', '94%']);

  // Works on BOTH mobile and desktop as the user scrolls through the sticky section
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const activeStage = CRAFT_STAGES[activeIndex];

  return (
    <section
      id="oficio"
      ref={containerRef}
      className="relative h-[210svh] touch-pan-y overflow-x-clip bg-[var(--bg-cinema)] text-[var(--ink-on-dark)] lg:h-[195vh]"
    >
      <div className="sticky top-0 flex min-h-[100svh] items-center overflow-x-clip">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left column */}
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-5xl">
                  Editado en
                </h2>
                <CapCutBadge variant="dark" />
              </div>

              <div
                role="tablist"
                aria-label="Etapas de edición"
                className="mt-5 flex flex-wrap justify-center gap-2 lg:mt-6 lg:justify-start"
              >
                {CRAFT_STAGES.map((stage, index) => {
                  const selected = index === activeIndex;
                  return (
                    <button
                      key={stage.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveIndex(index)}
                      className={`pressable font-timecode min-h-[36px] rounded-full px-3 py-1.5 text-[11px] tracking-wide sm:px-3.5 sm:text-xs ${
                        selected
                          ? 'bg-[var(--accent-yellow)] font-medium text-[var(--ink-primary)]'
                          : 'border border-[var(--border-on-dark)] text-[var(--ink-on-dark-muted)]'
                      }`}
                    >
                      {stage.trackLabel}
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-5 min-h-[108px] text-center sm:mt-7 sm:min-h-[132px] lg:text-left">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeStage.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 10, filter: 'blur(2px)' }
                    }
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8, filter: 'blur(2px)' }
                    }
                    transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <h3 className="font-display text-xl font-normal leading-snug tracking-[-0.02em] text-[var(--ink-on-dark)] sm:text-3xl">
                      {activeStage.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[var(--ink-on-dark-muted)] sm:mt-3 sm:text-base lg:mx-0">
                      {activeStage.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right column: CapCut PRO Timeline with scroll-driven vertical golden playhead */}
            <div className="min-w-0 lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-on-dark)] bg-[var(--bg-cinema-elevated)] p-4 sm:p-6">
                <div className="font-timecode mb-4 flex items-center justify-between border-b border-[var(--border-on-dark)] pb-2.5 text-[11px] text-[var(--ink-on-dark-muted)]">
                  <span>00:00</span>
                  <span>00:15</span>
                  <span>00:28</span>
                  <span>00:41</span>
                </div>

                <div className="relative space-y-3 py-2">
                  {/* Unified scroll-driven vertical golden playhead on BOTH mobile and desktop */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      shouldReduceMotion
                        ? { left: `${activeIndex * 32 + 18}%` }
                        : { left: playheadLeft }
                    }
                    className="pointer-events-none absolute -top-2.5 -bottom-2.5 z-20 w-[2px] bg-[var(--accent-yellow)]"
                  >
                    <div className="absolute -top-1 -left-[5px] h-3 w-3 rounded-sm bg-[var(--accent-yellow)]" />
                  </motion.div>

                  {/* Track V1 */}
                  <div className="grid grid-cols-12 items-center gap-2">
                    <span className="font-timecode col-span-2 text-[11px] text-[var(--ink-on-dark-muted)]">
                      V1
                    </span>
                    <div className="col-span-10 grid grid-cols-10 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(0)}
                        className={`pressable col-span-4 h-11 rounded-lg border px-2 text-left transition-[background-color,border-color] duration-200 ${
                          activeIndex === 0
                            ? 'border-[var(--accent-yellow)] bg-[var(--accent-yellow)]/20 text-[var(--ink-on-dark)]'
                            : 'border-white/10 bg-white/5 text-[var(--ink-on-dark-muted)]'
                        }`}
                      >
                        <span className="block truncate text-[11px] font-medium">Hook_01</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(0)}
                        className={`pressable col-span-3 h-11 rounded-lg border px-2 text-left transition-[background-color,border-color] duration-200 ${
                          activeIndex === 0
                            ? 'border-[var(--accent-yellow)]/70 bg-[var(--accent-yellow)]/15 text-[var(--ink-on-dark)]'
                            : 'border-white/10 bg-white/5 text-[var(--ink-on-dark-muted)]'
                        }`}
                      >
                        <span className="block truncate text-[11px] font-medium">B_Roll</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(2)}
                        className={`pressable col-span-3 h-11 rounded-lg border px-2 text-left transition-[background-color,border-color] duration-200 ${
                          activeIndex === 2
                            ? 'border-[var(--accent-yellow)]/60 bg-[var(--accent-yellow)]/12 text-[var(--ink-on-dark)]'
                            : 'border-white/10 bg-white/5 text-[var(--ink-on-dark-muted)]'
                        }`}
                      >
                        <span className="block truncate text-[11px] font-medium">Cierre</span>
                      </button>
                    </div>
                  </div>

                  {/* Track V2 */}
                  <div className="grid grid-cols-12 items-center gap-2">
                    <span className="font-timecode col-span-2 text-[11px] text-[var(--ink-on-dark-muted)]">
                      V2
                    </span>
                    <div className="col-span-10 grid grid-cols-10 gap-1.5">
                      <div className="col-span-2" />
                      <button
                        type="button"
                        onClick={() => setActiveIndex(1)}
                        className={`pressable col-span-6 h-11 rounded-lg border px-2.5 text-left transition-[background-color,border-color] duration-200 ${
                          activeIndex === 1
                            ? 'border-[var(--accent-yellow)] bg-[var(--accent-yellow)]/22 text-[var(--ink-on-dark)]'
                            : 'border-[#c8920a]/25 bg-[#c8920a]/10 text-[var(--ink-on-dark-muted)]'
                        }`}
                      >
                        <span className="block truncate text-[11px] font-medium">
                          CapCut_PRO_Ajuste
                        </span>
                      </button>
                      <div className="col-span-2" />
                    </div>
                  </div>

                  {/* Track A1 */}
                  <div className="grid grid-cols-12 items-center gap-2">
                    <span className="font-timecode col-span-2 text-[11px] text-[var(--ink-on-dark-muted)]">
                      A1
                    </span>
                    <div className="col-span-10 grid grid-cols-10 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(2)}
                        className={`pressable col-span-5 h-11 rounded-lg border px-2 text-left transition-[background-color,border-color] duration-200 ${
                          activeIndex === 2
                            ? 'border-[var(--accent-yellow)]/80 bg-[var(--accent-yellow)]/18 text-[var(--ink-on-dark)]'
                            : 'border-white/10 bg-[#3a2a20] text-[var(--ink-on-dark-muted)]'
                        }`}
                      >
                        <span className="block truncate text-[11px] font-medium">
                          Beat_Sync.wav
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(2)}
                        className={`pressable col-span-5 h-11 rounded-lg border px-2 text-left transition-[background-color,border-color] duration-200 ${
                          activeIndex === 2
                            ? 'border-[var(--accent-yellow)] bg-[var(--accent-yellow)]/22 text-[var(--ink-on-dark)]'
                            : 'border-white/10 bg-[#3a2a20] text-[var(--ink-on-dark-muted)]'
                        }`}
                      >
                        <span className="block truncate text-[11px] font-medium">
                          SFX_Master.wav
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="font-timecode mt-4 flex items-center justify-between border-t border-[var(--border-on-dark)] pt-3 text-[11px] text-[var(--ink-on-dark-muted)]">
                  <span>CAPCUT PRO · 9:16 MASTER</span>
                  <span className="text-[var(--accent-yellow-bright)]">60 FPS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
