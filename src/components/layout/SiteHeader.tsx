'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/', label: 'Home', shortLabel: 'Home' },
  { href: '/planets', label: 'Planets', shortLabel: 'Planets' },
  { href: '/facts', label: 'Space Facts', shortLabel: 'Facts' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border-hairline)] bg-[#030509]/76 backdrop-blur-md">
      <div className="safe-px mx-auto flex h-16 max-w-[1520px] items-center justify-between gap-2 sm:gap-3">
        {/* Brand Emblem */}
        <Link
          href="/"
          className="group flex min-w-0 shrink-0 items-center gap-2 focus-visible:rounded-md sm:gap-2.5"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
          >
            <circle
              cx="16"
              cy="16"
              r="5.5"
              fill="#38D9FF"
              fillOpacity="0.14"
              stroke="#38D9FF"
              strokeWidth="1.4"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="13"
              ry="5"
              transform="rotate(-24 16 16)"
              stroke="#F2F5FA"
              strokeOpacity="0.85"
              strokeWidth="1.2"
            />
            <circle cx="25.8" cy="11.6" r="1.7" fill="#38D9FF" />
          </svg>
          <div className="flex items-baseline gap-2">
            <span
              translate="no"
              className="font-display text-[13px] font-semibold tracking-[0.18em] text-[#F2F5FA] sm:text-base sm:tracking-[0.26em]"
            >
              ORBITAL
            </span>
            <span className="font-mono-tech hidden text-[10px] tracking-[0.18em] text-[#647087] uppercase md:inline">
              Space Explorer
            </span>
          </div>
        </Link>

        {/* Three Required Routes */}
        <nav
          aria-label="Primary navigation"
          className="flex shrink-0 items-center gap-0.5 sm:gap-2"
        >
          {NAV_ITEMS.map(({ href, label, shortLabel }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`orbital-btn relative inline-flex min-h-[36px] items-center rounded-full px-2.5 py-1.5 text-[11px] font-medium tracking-wide whitespace-nowrap sm:min-h-[38px] sm:px-4 sm:text-[13px] ${
                  isActive
                    ? 'bg-white/[0.09] text-[#F2F5FA]'
                    : 'text-[#98A4BA] hover:bg-white/[0.04] hover:text-[#F2F5FA]'
                }`}
              >
                <span className="sm:hidden">{shortLabel}</span>
                <span className="hidden sm:inline">{label}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-0.5 h-[1.5px] rounded-full bg-[#38D9FF] sm:inset-x-4"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
