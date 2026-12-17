import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  type PanInfo,
} from 'motion/react';
import { Play, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { VIDEO_PROJECTS, type VideoProject } from '../data/portfolio';

interface WorkShowcaseProps {
  onSelectProject: (project: VideoProject) => void;
}

/**
 * Returns relative slot position for a circular accordion (3+ items):
 *  0  -> center (active)
 * -1  -> left fanned card
 *  1  -> right fanned card
 *  2  -> tucked behind center (for 4+ items)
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
  isFannedOut: boolean;
  onBringToCenter: () => void;
  onOpenModal: () => void;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
}

function AccordionCard({
  project,
  slot,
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

  // Auto-play the active center card silently; pause side/back cards to save GPU & focus attention
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isCenter && isFannedOut) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isCenter, isFannedOut]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!isCenter) return;
    if (info.offset.x < -55 || info.velocity.x < -300) {
      onSwipeNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      onSwipePrev();
    }
  };

  // Accordion target transforms: stacked behind center before reveal, fanned out on scroll-in
  const targetX = !isFannedOut || isBack ? '0%' : slot === 0 ? '0%' : slot === -1 ? '-68%' : '68%';
  const targetY = !isFannedOut ? 14 : isBack ? 32 : slot === 0 ? 0 : 22;
  const targetScale = !isFannedOut ? (isCenter ? 0.96 : 0.88) : isBack ? 0.74 : isCenter ? 1 : 0.84;
  const targetRotate =
    !isFannedOut || shouldReduceMotion || isBack ? 0 : slot === 0 ? 0 : slot === -1 ? -6.5 : 6.5;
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
      transition={
        shouldReduceMotion
          ? { duration: 0.22 }
          : {
              type: 'spring',
              stiffness: 220,
              damping: 26,
              mass: 0.85,
            }
      }
      drag={isCenter && !shouldReduceMotion ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.22}
      onDragEnd={handleDragEnd}
      whileHover={
        !isCenter && !isBack && !shouldReduceMotion
          ? {
              y: 12,
              scale: 0.87,
              transition: { type: 'spring', stiffness: 320, damping: 24 },
            }
          : undefined
      }
      onClick={() => {
        if (isBack) return;
        if (isCenter) {
          onOpenModal();
        } else {
          onBringToCenter();
        }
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
      className={`absolute top-0 left-1/2 -ml-[128px] w-[256px] sm:-ml-[156px] sm:w-[312px] md:-ml-[170px] md:w-[340px] aspect-[9/16] select-none overflow-hidden rounded-[26px] bg-[var(--bg-cinema)] ${
        isBack
          ? 'pointer-events-none'
          : isCenter
            ? 'cursor-pointer ring-2 ring-[var(--accent-yellow)]/75 shadow-[0_34px_80px_-20px_rgba(36,25,19,0.48)]'
            : 'cursor-pointer ring-1 ring-white/15 shadow-[0_24px_50px_-20px_rgba(36,25,19,0.34)]'
      }`}
    >
      {/* Video + Poster */}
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

      {/* Depth scrim: lighter on active center card, slightly warmer & deeper on side cards */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isCenter
            ? 'bg-gradient-to-t from-[#1d1510]/85 via-transparent to-[#1d1510]/25 opacity-100'
            : 'bg-[#1d1510]/38 opacity-100'
        }`}
      />

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between">
        <span className="apple-glass-dark rounded-full px-3 py-1 text-[11px] font-medium text-[var(--ink-on-dark)]">
          {project.category}
        </span>
        <span className="apple-glass-dark font-timecode rounded-full px-2.5 py-1 text-[11px] text-[var(--accent-yellow-bright)]">
          {project.duration}
        </span>
      </div>

      {/* Center card bottom overlay */}
      <div
        className={`absolute inset-x-4 bottom-4 transition-opacity duration-250 ${
          isCenter ? 'opacity-100' : 'opacity-80'
        }`}
      >
        <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--ink-on-dark)] sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-0.5 text-xs text-[var(--ink-on-dark-muted)]">
          {project.role} · <span className="font-timecode">{project.fps}</span>
        </p>

        {isCenter && (
          <div className="mt-3.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-yellow)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] shadow-[0_8px_20px_-6px_rgba(242,193,46,0.65)]">
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>Ver con sonido</span>
            </span>
            <span className="apple-glass-dark flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-on-dark)]">
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: true, margin: '-100px' });
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const total = VIDEO_PROJECTS.length;
  const activeProject = VIDEO_PROJECTS[activeIndex];

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  return (
    <section id="obras" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
        <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          Obras seleccionadas
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Toca cualquiera de las piezas laterales o desliza para girar el acordeón. Pulsa el
          video central para abrirlo con sonido en pantalla completa.
        </p>
      </div>

      {/* Interactive 3-Video Accordion Deck (1 center + 2 fanned out to sides) */}
      <div ref={stageRef} className="relative mt-14 sm:mt-16">
        <div className="relative mx-auto h-[475px] w-full max-w-4xl sm:h-[575px] md:h-[625px]">
          {VIDEO_PROJECTS.map((project, index) => {
            const slot = getRelativeSlot(index, activeIndex, total);
            return (
              <AccordionCard
                key={project.id}
                project={project}
                slot={slot}
                isFannedOut={isInView}
                onBringToCenter={() => setActiveIndex(index)}
                onOpenModal={() => onSelectProject(project)}
                onSwipeNext={handleNext}
                onSwipePrev={handlePrev}
              />
            );
          })}
        </div>

        {/* Navigation Controls & Active Piece Editorial Caption */}
        <div className="mx-auto mt-6 max-w-2xl text-center">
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
                    className={`pressable h-2.5 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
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

          <div className="relative mt-6 min-h-[104px]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 8, filter: 'blur(2px)' }
                }
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6, filter: 'blur(2px)' }
                }
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              >
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {activeProject.summary}
                </p>
                <p className="font-timecode mt-2.5 text-xs text-[var(--ink-muted)]">
                  {activeProject.client} · {activeProject.resolution} · {activeProject.fps}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
