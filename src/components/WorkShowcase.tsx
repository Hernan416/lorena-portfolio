import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type PanInfo,
} from 'motion/react';
import { Play, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { VIDEO_PROJECTS, type VideoProject } from '../data/portfolio';

interface WorkShowcaseProps {
  onSelectProject: (project: VideoProject) => void;
  isModalOpen?: boolean;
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
  panOffsetX: number;
  isFannedOut: boolean;
  isMuted: boolean;
  isModalOpen: boolean;
  onToggleMute: () => void;
  onAutoMuteFallback: () => void;
  onBringToCenter: () => void;
  onOpenModal: () => void;
}

const APPLE_ACCORDION_SPRING = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 30,
  mass: 0.65,
};

function AccordionCard({
  project,
  slot,
  spreadPx,
  panOffsetX,
  isFannedOut,
  isMuted,
  isModalOpen,
  onToggleMute,
  onAutoMuteFallback,
  onBringToCenter,
  onOpenModal,
}: AccordionCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isCenter = slot === 0;
  const isBack = slot === 2;
  const [videoReady, setVideoReady] = useState(false);

  // Reset video visibility when leaving center so poster is always crisp
  useEffect(() => {
    if (!isCenter) {
      setVideoReady(false);
    }
  }, [isCenter]);

  // Single active video decoder: plays with sound by default, pauses when lightbox opens
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !isCenter || !isFannedOut) return;
    if (isModalOpen) {
      v.pause();
      return;
    }

    const timer = window.setTimeout(() => {
      v.muted = isMuted;
      v.play().catch(() => {
        // If browser blocks unmuted autoplay before first tap, play muted and unlock audio on first interaction
        v.muted = true;
        onAutoMuteFallback();
        v.play().catch(() => {});
      });
    }, 150);

    return () => {
      window.clearTimeout(timer);
      v.pause();
    };
  }, [isCenter, isFannedOut, isModalOpen, isMuted, onAutoMuteFallback]);

  const baseX = !isFannedOut || isBack ? 0 : slot === 0 ? 0 : slot === -1 ? -spreadPx : spreadPx;
  const targetX = isCenter ? baseX + panOffsetX : baseX + panOffsetX * 0.22;
  const targetY = !isFannedOut ? 12 : isBack ? 24 : slot === 0 ? 0 : 18;
  const targetScale = !isFannedOut ? (isCenter ? 0.95 : 0.86) : isBack ? 0.76 : isCenter ? 1 : 0.85;
  const targetRotate =
    !isFannedOut || shouldReduceMotion || isBack
      ? 0
      : slot === 0
        ? panOffsetX * 0.025
        : slot === -1
          ? -6
          : 6;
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
        panOffsetX !== 0
          ? { duration: 0 }
          : shouldReduceMotion
            ? { duration: 0.18 }
            : APPLE_ACCORDION_SPRING
      }
      whileHover={
        !isCenter && !isBack && !shouldReduceMotion
          ? {
              y: 10,
              scale: 0.88,
              transition: { type: 'spring', stiffness: 420, damping: 28 },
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
      className={`touch-pan-y absolute top-0 left-1/2 -ml-[min(35vw,144px)] w-[min(70vw,288px)] sm:-ml-[155px] sm:w-[310px] md:-ml-[168px] md:w-[336px] aspect-[9/16] select-none overflow-hidden rounded-[24px] bg-[var(--bg-cinema)] ${
        isBack
          ? 'pointer-events-none'
          : isCenter
            ? 'cursor-pointer ring-2 ring-[var(--accent-yellow)]/85 shadow-[0_28px_60px_-20px_rgba(36,25,19,0.44)]'
            : 'cursor-pointer ring-1 ring-white/15 shadow-[0_18px_38px_-18px_rgba(36,25,19,0.3)]'
      }`}
    >
      {/* Always keep crisp poster underneath so rapid swipes NEVER flash a brown empty box */}
      <img
        src={project.posterSrc}
        alt={project.title}
        decoding="async"
        loading="eager"
        draggable={false}
        className="h-full w-full object-cover"
      />

      {/* Active video fades in smoothly once decoded */}
      {isCenter && (
        <video
          ref={videoRef}
          src={project.videoSrc}
          poster={project.posterSrc}
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Lightweight depth scrim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
          isCenter
            ? 'bg-gradient-to-t from-[#1d1510]/82 via-transparent to-[#1d1510]/18'
            : 'bg-[#1d1510]/34'
        }`}
      />

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between sm:inset-x-3.5 sm:top-3.5">
        <span className="rounded-full bg-[#1d1510]/78 px-2.5 py-1 text-[10px] font-medium text-[var(--ink-on-dark)] sm:px-3 sm:text-[11px]">
          {project.category}
        </span>
        <span className="font-timecode rounded-full bg-[#1d1510]/78 px-2.5 py-1 text-[10px] text-[var(--accent-yellow-bright)] sm:text-[11px]">
          {project.duration}
        </span>
      </div>

      {/* Bottom HUD */}
      <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4">
        <h2 className="font-display text-lg font-medium tracking-[-0.02em] text-[var(--ink-on-dark)] sm:text-2xl">
          {project.title}
        </h2>

        {isCenter && (
          <div className="mt-2.5 flex items-center justify-between sm:mt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-yellow)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ink-primary)] sm:px-3.5 sm:text-xs">
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>Pantalla completa</span>
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMute();
              }}
              aria-label={isMuted ? 'Activar sonido' : 'Silenciar video'}
              className="pressable flex h-9 w-9 items-center justify-center rounded-full bg-[#1d1510]/82 text-[var(--ink-on-dark)]"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-[var(--accent-yellow)]" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-[var(--accent-yellow)]" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function WorkShowcase({ onSelectProject, isModalOpen = false }: WorkShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFannedOut, setIsFannedOut] = useState(false);
  const [spreadPx, setSpreadPx] = useState(140);
  const [isMuted, setIsMuted] = useState(false);
  const [needsGestureUnlock, setNeedsGestureUnlock] = useState(false);
  const [panOffsetX, setPanOffsetX] = useState(0);
  const didPanRef = useRef(false);

  // If browser blocked unmuted autoplay on initial load, unmute automatically on first tap/click anywhere
  useEffect(() => {
    if (!needsGestureUnlock) return;
    const unlock = () => {
      setIsMuted(false);
      setNeedsGestureUnlock(false);
    };
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [needsGestureUnlock]);

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 640) setSpreadPx(Math.round(w * 0.34));
      else if (w < 768) setSpreadPx(194);
      else setSpreadPx(236);
    };
    updateSpread();
    window.addEventListener('resize', updateSpread);
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsFannedOut(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  const handleAutoMuteFallback = useCallback(() => {
    setIsMuted(true);
    setNeedsGestureUnlock(true);
  }, []);

  const total = VIDEO_PROJECTS.length;
  const activeProject = VIDEO_PROJECTS[activeIndex];

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  // Unified pan gesture on deck container: never fights card `animate.x` or gets stuck on rapid swipes
  const handlePanStart = () => {
    didPanRef.current = false;
  };

  const handlePan = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (shouldReduceMotion) return;
    if (Math.abs(info.offset.x) > 8) {
      didPanRef.current = true;
    }
    const clamped = Math.max(-120, Math.min(120, info.offset.x * 0.65));
    setPanOffsetX(clamped);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setPanOffsetX(0);
    if (info.offset.x < -38 || info.velocity.x < -240) {
      didPanRef.current = true;
      handleNext();
    } else if (info.offset.x > 38 || info.velocity.x > 240) {
      didPanRef.current = true;
      handlePrev();
    }
    window.setTimeout(() => {
      didPanRef.current = false;
    }, 60);
  };

  return (
    <section id="obras" className="mx-auto max-w-6xl px-4 pt-4 pb-14 sm:px-8 sm:pt-6 sm:pb-20">
      <div className="relative touch-pan-y">
        <motion.div
          onPanStart={handlePanStart}
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          className="relative mx-auto h-[min(126vw,520px)] w-full max-w-4xl touch-pan-y sm:h-[570px] md:h-[615px]"
        >
          {VIDEO_PROJECTS.map((project, index) => {
            const slot = getRelativeSlot(index, activeIndex, total);
            return (
              <AccordionCard
                key={project.id}
                project={project}
                slot={slot}
                spreadPx={spreadPx}
                panOffsetX={panOffsetX}
                isFannedOut={isFannedOut}
                isMuted={isMuted}
                isModalOpen={isModalOpen}
                onToggleMute={() => {
                  setNeedsGestureUnlock(false);
                  setIsMuted((m) => !m);
                }}
                onAutoMuteFallback={handleAutoMuteFallback}
                onBringToCenter={() => {
                  if (!didPanRef.current) setActiveIndex(index);
                }}
                onOpenModal={() => {
                  if (!didPanRef.current) onSelectProject(project);
                }}
              />
            );
          })}
        </motion.div>

        {/* 44px Apple HIG Touch Controls + animated caption */}
        <div className="mx-auto mt-5 flex flex-col items-center sm:mt-6">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Video anterior"
              className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-1" role="tablist" aria-label="Seleccionar video">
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
                    className="pressable flex h-11 items-center justify-center px-1.5"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-[width,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isSelected
                          ? 'w-7 bg-[var(--ink-primary)]'
                          : 'w-2.5 bg-[var(--ink-primary)]/22'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente video"
              className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-1.5 h-5 text-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={activeProject.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 5, filter: 'blur(2px)' }
                }
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -4, filter: 'blur(2px)' }
                }
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="font-timecode text-[11px] text-[var(--ink-secondary)] sm:text-xs"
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
