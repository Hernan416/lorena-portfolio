import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import { Copy, Check, MessageCircle } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { CapCutBadge } from './CapCutBadge';

export function ContactFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, margin: '-60px' });
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.whatsappRaw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.open(PORTFOLIO_PROFILE.whatsappUrl, '_blank', 'noreferrer');
    }
  };

  return (
    <footer
      id="contacto"
      ref={footerRef}
      className="border-t border-[var(--border-on-dark)] bg-[var(--bg-cinema)] text-[var(--ink-on-dark)]"
    >
      <div
        className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24"
        style={{ paddingBottom: 'calc(3rem + env(safe-area-inset-bottom, 0px))' }}
      >
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:items-end lg:text-left"
        >
          <div className="flex flex-col items-center lg:items-start">
            <h2 className="font-display text-[clamp(2.25rem,8vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[var(--ink-on-dark)] text-balance">
              ¿Editamos tu próximo{' '}
              <span className="italic font-normal text-[var(--accent-yellow)]">video</span>?
            </h2>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <a
                href={PORTFOLIO_PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="pressable inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[var(--accent-yellow)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--accent-yellow-bright)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp · {PORTFOLIO_PROFILE.whatsappDisplay}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyNumber}
                className="pressable inline-flex min-h-[48px] min-w-[172px] items-center justify-center gap-2 rounded-full border border-[var(--border-on-dark)] bg-white/5 px-5 py-3.5 text-sm font-medium text-[var(--ink-on-dark)] hover:bg-white/10"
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
                      transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                      className="inline-flex items-center gap-1.5 text-[var(--accent-yellow-bright)]"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Número copiado</span>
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
                      transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar número</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          <CapCutBadge variant="dark" size="sm" />
        </motion.div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-on-dark)] pt-7 text-center text-xs text-[var(--ink-on-dark-muted)] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} — {PORTFOLIO_PROFILE.role}
          </p>
          <p className="font-timecode">{PORTFOLIO_PROFILE.whatsappRaw}</p>
        </div>
      </div>
    </footer>
  );
}
