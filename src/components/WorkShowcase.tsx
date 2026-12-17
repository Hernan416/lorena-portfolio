import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type PanInfo,
} from 'motion/react';
import { Play, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { VIDEO_PROJECTS, type VideoProject } from '../data/portfolio';

interface WorkShowcaseProps {
  onSelectProject: (project: VideoProject) => void;
}

/**
 * Circular slot mapping:
 *  0 -> center (active)
 * -1 -> left fanned card
 *  1 -> right fanned card
 *  2 -> tucked behind center (4th card)
 */
function getRelativeSlot(index: number, activeIndex: number, total: number): -1 | 0 | 1 | 2 {
  const diff = (index - activeIndex + total) % total;
  if (diff === 0) return 0;
  if (diff === 1) return 1;
  if (diff === total - 1) return -1;
  return 2;
}

interface AccordionCardProps {
  project: VideoProject;
  slot: -1 | 0 | 1 | 2;
  spreadPx: number;
  isFannedOut: boolean;
  onBringToCenter: () => void;
  onOpenModal: () => void;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
}

const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.55,
};

function AccordionCard({
  project,
  slot,
  spreadPx,
  isFannedOut,
  onBringToCenter,
  onOpenModal,
  onSwipeNext,
  onSwipePrev,
}: AccordionCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isCenter = slot === 0;
  const isBack = slot === 2;

  // Defer play slightly after slot switch so the GPU spring glides at locked 60+ fps
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (!isCenter || !isFannedOut) {
      v.pause();
      return;
    }
    const timer = window.setTimeout(() => {
      v.play().catch(() => {});
    }, 150);
    return () => window.clearTimeout(timer);
  }, [isCenter, isFannedOut]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!isCenter) return;
    if (info.offset.x < -45 || info.velocity.x < -260) {
      onSwipeNext();
    } else if (info.offset.x > 45 || info.velocity.x > 260) {
      onSwipePrev();
    }
  };

  const targetX = !isFannedOut || isBack ? 0 : slot === 0 ? 0 : slot === -1 ? -spreadPx : spreadPx;
  const targetY = !isFannedOut ? 10 : isBack ? 26 : slot === 0 ? 0 : 18;
  const targetScale = !isFannedOut ? (isCenter ? 0.96 : 0.88) : isBack ? 0.76 : isCenter ? 1 : 0.85;
  const targetRotate =
    !isFannedOut || shouldReduceMotion || isBack ? 0 : slot === 0 ? 0 : slot === -1 ? -6 : 6;
  const targetOpacity = !isFannedOut ? (isCenter ? 1 : 0) : isBack ? 0 : isCenter ? 1 : 0.92;

  return (
    <motion.div
      initial={false}
      animate={{
        x: targetX,
        y: targetY,
        scale: targetScale,
        rotate: targetRotate,
        opacity: targetOpacity,
        zIndex: isCenter ? 30 : isBack ? 5 : 15,
      }}
      transition={shouldReduceMotion ? { duration: 0.18 } : SNAPPY_SPRING}
      style={{ willChange: 'transform, opacity' }}
      drag={isCenter && !shouldReduceMotion ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.18}
      onDragEnd={handleDragEnd}
      whileHover={
        !isCenter && !isBack && !shouldReduceMotion
          ? {
              y: 10,
              scale: 0.88,
              transition: { type: 'spring', stiffness: 460, damping: 30 },
            }
          : undefined
      }
      onClick={() => {
        if (isBack) return;
        if (isCenter) onOpenModal();
        else onBringToCenter();
      }}
      role="button"
      tabIndex={isBack ? -1 : 0}
      aria-hidden={isBack}
      aria-label={
        isCenter
          ? `Abrir ${project.title} en pantalla completa`
          : `Traer ${project.title} al centro`
      }
      onKeyDown={(e) => {
        if (isBack) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (isCenter) onOpenModal();
          else onBringToCenter();
        }
      }}
      className={`absolute top-0 left-1/2 -ml-[128px] w-[256px] sm:-ml-[156px] sm:w-[312px] md:-ml-[168px] md:w-[336px] aspect-[9/16] select-none overflow-hidden rounded-[26px] bg-[var(--bg-cinema)] ${
        isBack
          ? 'pointer-events-none'
          : isCenter
            ? 'cursor-pointer ring-2 ring-[var(--accent-yellow)]/80 shadow-[0_32px_72px_-20px_rgba(36,25,19,0.45)]'
            : 'cursor-pointer ring-1 ring-white/15 shadow-[0_20px_44px_-18px_rgba(36,25,19,0.32)]'
      }`}
    >
      <video
        ref={videoRef}
        src={project.videoSrc}
        poster={project.posterSrc}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />

      {/* Crisp lightweight scrim (no heavy backdrop-blur inside moving layers) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
          isCenter
            ? 'bg-gradient-to-t from-[#1d1510]/82 via-transparent to-[#1d1510]/20'
            : 'bg-[#1d1510]/36'
        }`}
      />

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between">
        <span className="rounded-full bg-[#1d1510]/78 px-3 py-1 text-[11px] font-medium text-[var(--ink-on-dark)]">
          {project.category}
        </span>
        <span className="font-timecode rounded-full bg-[#1d1510]/78 px-2.5 py-1 text-[11px] text-[var(--accent-yellow-bright)]">
          {project.duration}
        </span>
      </div>

      {/* Bottom HUD */}
      <div className="absolute inset-x-4 bottom-4">
        <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--ink-on-dark)] sm:text-2xl">
          {project.title}
        </h2>

        {isCenter && (
          <div className="mt-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-yellow)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] shadow-[0_8px_20px_-6px_rgba(242,193,46,0.65)]">
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>Ver con sonido</span>
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1d1510]/78 text-[var(--ink-on-dark)]">
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFannedOut, setIsFannedOut] = useState(false);
  const [spreadPx, setSpreadPx] = useState(232);

  // Measure viewport width once + on resize for numeric GPU pixel offsets
  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 640) setSpreadPx(132);
      else if (w < 768) setSpreadPx(198);
      else setSpreadPx(236);
    };
    updateSpread();
    window.addEventListener('resize', updateSpread);
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  // Fan out immediately on entrance right after first paint
  useEffect(() => {
    const timer = window.setTimeout(() => setIsFannedOut(true), 90);
    return () => window.clearTimeout(timer);
  }, []);

  const total = VIDEO_PROJECTS.length;
  const activeProject = VIDEO_PROJECTS[activeIndex];

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  return (
    <section id="obras" className="mx-auto max-w-6xl px-5 pt-6 pb-20 sm:px-8 sm:pt-8 sm:pb-24">
      {/* Interactive 4-Video Accordion Deck (1 center + 2 fanned out to sides) */}
      <div className="relative">
        <div className="relative mx-auto h-[475px] w-full max-w-4xl sm:h-[570px] md:h-[615px]">
          {VIDEO_PROJECTS.map((project, index) => {
            const slot = getRelativeSlot(index, activeIndex, total);
            return (
              <AccordionCard
                key={project.id}
                project={project}
                slot={slot}
                spreadPx={spreadPx}
                isFannedOut={isFannedOut}
                onBringToCenter={() => setActiveIndex(index)}
                onOpenModal={() => onSelectProject(project)}
                onSwipeNext={handleNext}
                onSwipePrev={handlePrev}
              />
            );
          })}
        </div>

        {/* Compact Navigation Controls */}
        <div className="mx-auto mt-6 flex flex-col items-center">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Video anterior"
              className="pressable flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-warm)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Seleccionar video">
              {VIDEO_PROJECTS.map((project, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Mostrar ${project.title}`}
                    onClick={() => setActiveIndex(index)}
                    className={`pressable h-2.5 rounded-full transition-[width,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isSelected
                        ? 'w-8 bg-[var(--ink-primary)]'
                        : 'w-2.5 bg-[var(--ink-primary)]/20 hover:bg-[var(--ink-primary)]/40'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente video"
              className="pressable flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-warm)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 h-6 text-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={activeProject.id}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                className="font-timecode text-xs text-[var(--ink-secondary)]"
              >
                {activeProject.role} · {activeProject.resolution} · {activeProject.fps}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
