import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Play, ArrowUpRight } from 'lucide-react';
import { VIDEO_PROJECTS, type VideoProject } from '../data/portfolio';

interface WorkShowcaseProps {
  onSelectProject: (project: VideoProject) => void;
}

interface ProjectCardProps {
  project: VideoProject;
  onSelect: (project: VideoProject) => void;
  delayIndex: number;
}

function ProjectCard({ project, onSelect, delayIndex }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();
  const [hasVideo, setHasVideo] = useState(false);

  const handlePointerEnter = () => {
    if (videoRef.current && hasVideo) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handlePointerLeave = () => {
    if (videoRef.current && hasVideo) {
      videoRef.current.pause();
    }
  };

  // Non-uniform stagger delays (Choreograph skill rule: never uniform i * 0.1)
  const delays = [0, 0.08, 0.14];
  const delay = shouldReduceMotion ? 0 : (delays[delayIndex] ?? 0.16);

  return (
    <motion.article
      ref={cardRef}
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: 22,
            }
      }
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.23, 1, 0.32, 1],
      }}
      className={project.featured ? 'md:col-span-2' : 'md:col-span-1'}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="video-card pressable group block w-full text-left"
      >
        {/* Cinema Frame with clip-path film reveal */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { clipPath: 'inset(0 0 10% 0 round 16px)' }}
          animate={isInView ? { clipPath: 'inset(0 0 0% 0 round 16px)' } : undefined}
          transition={{ duration: 0.72, delay, ease: [0.23, 1, 0.32, 1] }}
          className={`relative overflow-hidden rounded-2xl bg-[var(--bg-cinema)] ${
            project.featured ? 'aspect-[16/9] sm:aspect-[21/10]' : 'aspect-[16/10]'
          }`}
        >
          <img
            src={project.posterSrc}
            alt={`Fotograma de ${project.title}`}
            loading="lazy"
            className="video-card-media h-full w-full object-cover"
          />

          <video
            ref={videoRef}
            src={project.videoSrc}
            poster={project.posterSrc}
            muted
            loop
            playsInline
            preload="metadata"
            onCanPlay={() => setHasVideo(true)}
            className={`video-card-media absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              hasVideo ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Subtle bottom gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1d1510]/70 via-transparent to-[#1d1510]/15"
          />

          {/* Top tags */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between">
            <span className="apple-glass-dark rounded-full px-3 py-1 text-xs font-medium text-[var(--ink-on-dark)]">
              {project.category}
            </span>
            <span className="apple-glass-dark font-timecode rounded-full px-3 py-1 text-xs text-[var(--accent-yellow-bright)]">
              {project.duration}
            </span>
          </div>

          {/* Bottom-right Play Pill */}
          <div className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-[var(--accent-yellow)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-[0_10px_24px_-8px_rgba(29,21,16,0.5)] video-card-play">
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Ver pieza</span>
          </div>
        </motion.div>

        {/* Clean editorial metadata underneath (no nested cards) */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)] group-hover:text-[var(--accent-ochre)] transition-colors duration-200">
                {project.title}
              </h3>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-ochre)]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.summary}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)] sm:text-right">
            <span className="font-medium text-[var(--ink-primary)]">{project.client}</span>
            <span className="font-timecode">{project.year}</span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  return (
    <section id="obras" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
        <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          Obras seleccionadas
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Tres piezas recientes donde el montaje, el color y la cadencia sonora definen la
          identidad de cada proyecto.
        </p>
      </div>

      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {VIDEO_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
            delayIndex={index}
          />
        ))}
      </div>
    </section>
  );
}
