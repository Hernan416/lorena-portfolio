import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { TOOLKIT } from '../data/portfolio';

export function ColorGradingSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(54);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, ratio)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section
      id="color"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-warm)]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial copy & toolkit */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
              Etalonaje &amp; atmósfera
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
              Desliza el divisor para comparar el archivo original plano en Log frente al
              etalonaje final. Cada plano busca calidez natural, pieles equilibradas y sombras
              profundas sin perder textura.
            </p>

            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Herramientas de estudio
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {TOOLKIT.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 1:1 Pointer-Captured Clip-Path Comparison Slider */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label="Comparador interactivo de corrección de color RAW Log frente a Color Final"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(position)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl bg-[var(--bg-cinema)] shadow-[0_24px_60px_-24px_rgba(36,25,19,0.28)] touch-none"
            >
              {/* Base Layer: Flat RAW Log Simulation */}
              <img
                src="/images/frame-documental.jpg"
                alt="Fotograma original en perfil Log sin corrección de color"
                draggable={false}
                className="h-full w-full object-cover"
                style={{
                  filter: 'saturate(0.32) contrast(0.76) brightness(1.06) sepia(0.08)',
                }}
              />

              {/* Top Layer: Final Warm Cinema Grade clipped via clip-path: inset() */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `inset(0 ${100 - position}% 0 0)`,
                }}
              >
                <img
                  src="/images/frame-documental.jpg"
                  alt="Fotograma con etalonaje final cálido"
                  draggable={false}
                  className="h-full w-full object-cover"
                  style={{
                    filter: 'saturate(1.12) contrast(1.06)',
                  }}
                />
              </div>

              {/* Labels */}
              <div className="pointer-events-none absolute top-4 left-4">
                <span className="apple-glass-dark font-timecode rounded-full px-3 py-1 text-[11px] text-[var(--accent-yellow-bright)]">
                  COLOR FINAL · 35MM
                </span>
              </div>
              <div className="pointer-events-none absolute top-4 right-4">
                <span className="apple-glass-dark font-timecode rounded-full px-3 py-1 text-[11px] text-[var(--ink-on-dark-muted)]">
                  RAW LOG C
                </span>
              </div>

              {/* Tactile vertical divider + golden knob */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[var(--accent-yellow)] shadow-[0_0_16px_rgba(242,193,46,0.55)]"
                style={{ left: `${position}%` }}
              >
                <div
                  className={`absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent-yellow)] text-[var(--ink-primary)] shadow-[0_10px_24px_rgba(29,21,16,0.45)] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isDragging ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>
            </div>

            <div className="font-timecode mt-3 flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span>ARRASTRA O USA FLECHAS ← →</span>
              <span>{Math.round(position)}% REVELADO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
