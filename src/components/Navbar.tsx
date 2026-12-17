import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { label: 'Videos', href: '#obras' },
  { label: 'Proceso', href: '#oficio' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [condensed, setCondensed] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 48;
    if (next !== condensed) {
      setCondensed(next);
    }
  });

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:px-6 pointer-events-none">
      <motion.nav
        aria-label="Navegación principal"
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0.2 }
            : { type: 'spring', bounce: 0, duration: 0.5 }
        }
        className={`pointer-events-auto apple-glass flex items-center justify-between gap-4 rounded-full transition-[padding,max-width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          condensed
            ? 'w-full max-w-xl px-4 py-2 sm:px-5'
            : 'w-full max-w-4xl px-5 py-2.5 sm:px-6'
        }`}
      >
        <a
          href="#inicio"
          className="pressable flex items-center gap-2.5 rounded-full py-1 pr-2 text-sm font-semibold tracking-tight text-[var(--ink-primary)]"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[var(--accent-yellow)] ring-2 ring-[var(--ink-primary)]/15"
          />
          <span className="font-display text-base font-medium tracking-[-0.02em]">
            {PORTFOLIO_PROFILE.name}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="pressable inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--ink-primary)]/5 hover:text-[var(--ink-primary)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={PORTFOLIO_PROFILE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="pressable inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-4 py-1.5 text-sm font-medium text-[var(--ink-on-dark)] hover:bg-[#36261d]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[var(--accent-yellow)]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </motion.nav>
    </header>
  );
}
