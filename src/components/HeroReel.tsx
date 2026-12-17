import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { CapCutBadge } from './CapCutBadge';

export function HeroReel() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative mx-auto max-w-5xl px-4 pt-[calc(1.75rem+env(safe-area-inset-top,0px))] pb-2 sm:px-8 md:pt-32 md:pb-5"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="font-display text-[clamp(2.15rem,8vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[var(--ink-primary)] text-balance"
        >
          Lorena Ruiz — edición con{' '}
          <span className="italic font-normal text-[var(--accent-ochre)]">ritmo</span>.
        </motion.h1>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: shouldReduceMotion ? 0 : 0.06,
            ease: [0.23, 1, 0.32, 1],
          }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3"
        >
          <CapCutBadge variant="light" size="sm" />

          <a
            href={PORTFOLIO_PROFILE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="pressable inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 py-1.5 text-xs font-semibold text-[var(--ink-on-dark)] shadow-[0_10px_22px_-12px_rgba(36,25,19,0.5)] sm:px-5 sm:py-2 sm:text-sm"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[var(--accent-yellow)] sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Cotizar por WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
