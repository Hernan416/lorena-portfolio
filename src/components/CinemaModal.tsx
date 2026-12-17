import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Play, Pause, Volume2, VolumeX, Maximize2, Film } from 'lucide-react';
import type { VideoProject } from '../data/portfolio';

interface CinemaModalProps {
  project: VideoProject | null;
  onClose: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function CinemaModal({ project, onClose }: CinemaModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoMissing, setVideoMissing] = useState(false);

  // Reset player state when project changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setVideoMissing(false);
  }, [project?.id]);

  // Lock body scroll & instant keyboard shortcuts (zero delay on keyboard actions)
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && videoRef.current && !videoMissing) {
        e.preventDefault();
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, videoMissing]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v || videoMissing) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const nextTime = (Number(e.target.value) / 100) * duration;
    v.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Reproductor de ${project.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex h-[100dvh] items-center justify-center overscroll-contain bg-[#140e0b]/86 p-3 sm:p-6"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.18 }
                : { type: 'spring', bounce: 0, duration: 0.42 }
            }
            onClick={(e) => e.stopPropagation()}
            className={`w-full overflow-hidden rounded-2xl border border-[var(--border-on-dark)] bg-[var(--bg-cinema)] text-[var(--ink-on-dark)] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.75)] ${
              project.aspect === 'vertical' ? 'max-w-lg' : 'max-w-5xl'
            }`}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="font-display text-lg font-medium tracking-[-0.02em] sm:text-xl">
                  {project.title}
                </h3>
                <span className="font-timecode text-xs text-[var(--accent-yellow-bright)]">
                  {project.fps} · {project.resolution}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar reproductor"
                className="pressable flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-on-dark)] bg-white/5 text-[var(--ink-on-dark)] hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video viewport */}
            <div
              className={`relative w-full bg-black ${
                project.aspect === 'vertical'
                  ? 'mx-auto flex h-[60dvh] max-h-[660px] items-center justify-center'
                  : 'aspect-video'
              }`}
            >
              {!videoMissing ? (
                <video
                  ref={videoRef}
                  src={project.videoSrc}
                  poster={project.posterSrc}
                  playsInline
                  autoPlay
                  onClick={togglePlay}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onError={() => setVideoMissing(true)}
                  className="h-full w-full cursor-pointer object-contain"
                />
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={project.posterSrc}
                    alt={`Fotograma de ${project.title}`}
                    className="h-full w-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="apple-glass-dark max-w-md rounded-2xl p-6">
                      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-yellow)] text-[var(--ink-primary)]">
                        <Film className="h-5 w-5" />
                      </div>
                      <p className="font-display mt-4 text-xl font-medium text-[var(--ink-on-dark)]">
                        Espacio listo para tu video
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                        Guarda tu archivo en{' '}
                        <code className="font-timecode rounded bg-white/10 px-1.5 py-0.5 text-xs text-[var(--accent-yellow-bright)]">
                          public{project.videoSrc}
                        </code>{' '}
                        y se reproducirá automáticamente aquí y en la vista previa.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cinema controls & editorial notes */}
            <div
              className="px-4 py-3.5 sm:px-6 sm:py-4"
              style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
            >
              {!videoMissing && (
                <div className="mb-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                    className="pressable flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-yellow)] text-[var(--ink-primary)]"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 fill-current translate-x-[0.5px]" />
                    )}
                  </button>

                  <span className="font-timecode shrink-0 text-xs text-[var(--ink-on-dark-muted)]">
                    {formatSeconds(currentTime)} / {formatSeconds(duration)}
                  </span>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.1}
                    value={progressPercent}
                    onChange={handleSeek}
                    aria-label="Línea de tiempo del video"
                    className="h-1.5 flex-1 cursor-pointer accent-[var(--accent-yellow)]"
                  />

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                    className="pressable flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--ink-on-dark-muted)] hover:bg-white/10 hover:text-[var(--ink-on-dark)]"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Pantalla completa"
                    className="pressable flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--ink-on-dark-muted)] hover:bg-white/10 hover:text-[var(--ink-on-dark)]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 border-t border-[var(--border-on-dark)] pt-3.5 text-xs text-[var(--ink-on-dark-muted)]">
                <span className="font-medium text-[var(--ink-on-dark)]">{project.role}</span>
                <span className="font-timecode">
                  {project.resolution} · {project.fps}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
