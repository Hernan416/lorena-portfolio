import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Copy, Check, Mail, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_PROFILE.email}`;
    }
  };

  return (
    <footer id="contacto" className="bg-[var(--bg-cinema)] text-[var(--ink-on-dark)]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[var(--ink-on-dark)] text-balance">
              ¿Tienes una historia esperando su{' '}
              <span className="italic font-normal text-[var(--accent-yellow)]">ritmo</span>?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-on-dark-muted)]">
              Disponible para campañas comerciales, documentales, videoclips y piezas de marca.
              Escríbeme con tu idea, fechas y referencias.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="pressable inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-yellow)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--accent-yellow-bright)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="pressable inline-flex min-w-[168px] items-center justify-center gap-2 rounded-full border border-[var(--border-on-dark)] bg-white/5 px-5 py-3.5 text-sm font-medium text-[var(--ink-on-dark)] hover:bg-white/10"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, filter: 'blur(2px)', y: 4 }
                      }
                      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, filter: 'blur(2px)', y: -4 }
                      }
                      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                      className="inline-flex items-center gap-1.5 text-[var(--accent-yellow-bright)]"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Correo copiado</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, filter: 'blur(2px)', y: 4 }
                      }
                      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, filter: 'blur(2px)', y: -4 }
                      }
                      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar correo</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <a
              href={PORTFOLIO_PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-on-dark-muted)] hover:text-[var(--accent-yellow)]"
            >
              <span>Instagram</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.vimeo}
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-on-dark-muted)] hover:text-[var(--accent-yellow)]"
            >
              <span>Vimeo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-on-dark-muted)] hover:text-[var(--accent-yellow)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-on-dark)] pt-8 text-xs text-[var(--ink-on-dark-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} — {PORTFOLIO_PROFILE.role}
          </p>
          <p className="font-timecode">{PORTFOLIO_PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
