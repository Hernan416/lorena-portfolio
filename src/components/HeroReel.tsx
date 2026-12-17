import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { CapCutBadge } from './CapCutBadge';

export function HeroReel() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative mx-auto max-w-5xl px-5 pt-28 pb-4 sm:px-8 sm:pt-36 sm:pb-6"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="font-display text-[clamp(2.6rem,6.8vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--ink-primary)] text-balance"
        >
          Lorena Ruiz — edición con{' '}
          <span className="italic font-normal text-[var(--accent-ochre)]">ritmo</span>.
        </motion.h1>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: [0.23, 1, 0.32, 1],
          }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <CapCutBadge variant="light" />

          <a
            href={PORTFOLIO_PROFILE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="pressable inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2 text-xs font-semibold text-[var(--ink-on-dark)] shadow-[0_12px_26px_-12px_rgba(36,25,19,0.5)] hover:bg-[#35251c] sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 text-[var(--accent-yellow)]" aria-hidden="true" />
            <span>Cotizar por WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
