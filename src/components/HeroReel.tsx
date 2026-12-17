import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { Play, ArrowDown } from 'lucide-react';
import { PORTFOLIO_PROFILE, VIDEO_PROJECTS, type VideoProject } from '../data/portfolio';

interface HeroReelProps {
  onOpenShowreel: (project: VideoProject) => void;
}

function formatScrollTimecode(progress: number): string {
  const totalFrames = Math.round(progress * 24 * 68);
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

export function HeroReel({ onOpenShowreel }: HeroReelProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);
  const [timecode, setTimecode] = useState('00:00:00:00');

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.7,
  });

  const frameScale = useTransform(smoothProgress, [0.05, 0.45], [0.92, 1]);
  const frameRadius = useTransform(smoothProgress, [0.05, 0.45], [28, 16]);
  const mediaY = useTransform(smoothProgress, [0, 1], ['-3%', '4%']);
  const playheadWidth = useTransform(smoothProgress, [0.05, 0.85], ['12%', '100%']);

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    setTimecode(formatScrollTimecode(Math.max(0, Math.min(1, v))));
  });

  const flagshipProject = VIDEO_PROJECTS[0];

  return (
    <section
      id="inicio"
      className="relative mx-auto max-w-6xl px-5 pt-32 pb-16 sm:px-8 sm:pt-40 sm:pb-24"
    >
      {/* Editorial Header — Choreographed Wave (Lead 0ms -> Support 75ms -> Action 135ms) */}
      <div className="mx-auto max-w-4xl text-center">
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
          className="font-display text-[clamp(2.75rem,7vw,5.75rem)] font-medium leading-[1.01] tracking-[-0.03em] text-[var(--ink-primary)] text-balance"
        >
          El ritmo que transforma imágenes en{' '}
          <span className="italic font-normal text-[var(--accent-ochre)]">historias</span>.
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: [0.23, 1, 0.32, 1],
          }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
        >
          Soy <strong className="font-semibold text-[var(--ink-primary)]">Lorena Ruiz</strong>,
          editora de video y montadora audiovisual. Construyo campañas, documentales y piezas
          musicales con pulso cinematográfico, color cálido y precisión en cada corte.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: shouldReduceMotion ? 0 : 0.14,
            ease: [0.23, 1, 0.32, 1],
          }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => onOpenShowreel(flagshipProject)}
            className="pressable inline-flex items-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-on-dark)] shadow-[0_14px_30px_-14px_rgba(36,25,19,0.5)] hover:bg-[#35251c]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-yellow)] text-[var(--ink-primary)]">
              <Play className="h-3 w-3 fill-current translate-x-[0.5px]" aria-hidden="true" />
            </span>
            <span>Reproducir pieza principal</span>
          </button>

          <a
            href="#obras"
            className="pressable inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-warm)]"
          >
            <span>Explorar portafolio</span>
            <ArrowDown className="h-4 w-4 text-[var(--ink-secondary)]" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Apple-style Scroll-Expanding Cinema Showreel Stage */}
      <div ref={stageRef} className="mt-14 sm:mt-20">
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  scale: frameScale,
                  borderRadius: frameRadius,
                }
          }
          className="group relative overflow-hidden rounded-2xl bg-[var(--bg-cinema)] shadow-[0_32px_70px_-24px_rgba(36,25,19,0.34)]"
        >
          <button
            type="button"
            onClick={() => onOpenShowreel(flagshipProject)}
            aria-label={`Reproducir ${flagshipProject.title}`}
            className="relative block aspect-[16/9] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-offset-[-4px]"
          >
            {/* Subtle scroll parallax inside the cinema viewport */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: mediaY }}
              className="absolute inset-[-4%] h-[108%] w-[108%]"
            >
              <img
                src={PORTFOLIO_PROFILE.showreelPoster}
                alt="Fotograma cinematográfico del portafolio de Lorena Ruiz"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
              />
              <video
                src={PORTFOLIO_PROFILE.showreelSrc}
                poster={PORTFOLIO_PROFILE.showreelPoster}
                muted
                loop
                playsInline
                autoPlay
                onCanPlay={() => setVideoReady(true)}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </motion.div>

            {/* Warm cinema vignette for legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1d1510]/85 via-[#1d1510]/15 to-[#1d1510]/30"
            />

            {/* Top cinema HUD */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-6 sm:top-6">
              <div className="apple-glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--ink-on-dark)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--accent-yellow)]"
                />
                <span>{flagshipProject.title}</span>
              </div>

              <div className="apple-glass-dark font-timecode hidden rounded-full px-3.5 py-1.5 text-xs tracking-wider text-[var(--accent-yellow-bright)] sm:inline-flex">
                TC {timecode}
              </div>
            </div>

            {/* Center tactile play disc */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="pressable video-card-play flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-yellow)] text-[var(--ink-primary)] shadow-[0_18px_40px_-10px_rgba(242,193,46,0.65)] sm:h-20 sm:w-20">
                <Play
                  className="h-6 w-6 fill-current translate-x-[2px] sm:h-7 sm:w-7"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Bottom timeline scrubber bar synced with page scroll */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
              <div className="mb-2.5 flex items-end justify-between text-xs text-[var(--ink-on-dark-muted)]">
                <span className="font-medium text-[var(--ink-on-dark)]">
                  {flagshipProject.category} · {flagshipProject.role}
                </span>
                <span className="font-timecode">
                  {flagshipProject.fps} · {flagshipProject.resolution}
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                <motion.div
                  style={shouldReduceMotion ? { width: '35%' } : { width: playheadWidth }}
                  className="h-full rounded-full bg-[var(--accent-yellow)]"
                />
              </div>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
