interface CapCutBadgeProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

/**
 * Clean geometric SVG mark inspired by CapCut's interlocking ribbon/cut symbol
 */
export function CapCutLogoIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4.5 7.2C4.5 6.26 5.26 5.5 6.2 5.5H13.4C14.12 5.5 14.78 5.9 15.1 6.55L17.4 11.2L19.5 10.15M4.5 16.8C4.5 17.74 5.26 18.5 6.2 18.5H13.4C14.12 18.5 14.78 18.1 15.1 17.45L17.4 12.8L19.5 13.85"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 7.2V16.8"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CapCutBadge({ variant = 'light', size = 'md' }: CapCutBadgeProps) {
  const isDark = variant === 'dark';
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border ${
        size === 'sm' ? 'px-3 py-1 text-xs' : 'px-3.5 py-1.5 text-xs sm:text-sm'
      } font-semibold tracking-tight ${
        isDark
          ? 'border-[var(--border-on-dark)] bg-white/8 text-[var(--ink-on-dark)]'
          : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[0_6px_18px_-10px_rgba(36,25,19,0.2)]'
      }`}
    >
      <span
        className={`flex items-center justify-center rounded-md ${
          size === 'sm' ? 'h-5 w-5' : 'h-6 w-6'
        } ${
          isDark
            ? 'bg-[var(--ink-on-dark)] text-[var(--bg-cinema)]'
            : 'bg-[var(--ink-primary)] text-[var(--ink-on-dark)]'
        }`}
      >
        <CapCutLogoIcon className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      </span>
      <span>CapCut</span>
      <span className="rounded-full bg-[var(--accent-yellow)] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[var(--ink-primary)]">
        PRO
      </span>
    </span>
  );
}
