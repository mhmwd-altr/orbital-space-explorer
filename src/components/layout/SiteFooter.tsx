import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] bg-[#030509]/95">
      <div className="safe-px mx-auto flex max-w-[1520px] flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span
              translate="no"
              className="font-display text-xs font-semibold tracking-[0.26em] text-[#F2F5FA]"
            >
              ORBITAL
            </span>
            <span className="text-xs text-[#647087]">·</span>
            <span className="font-editorial text-sm italic text-[#98A4BA]">
              Beyond the Ordinary.
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-[#647087]">
            Planetary data sourced from NASA Planetary Fact Sheets. 2K planetary textures by{' '}
            <a
              href="https://www.solarsystemscope.com/textures/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/20 underline-offset-2 transition-colors hover:text-[#98A4BA]"
            >
              Solar System Scope
            </a>{' '}
            (CC BY 4.0).
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#98A4BA]"
        >
          <Link href="/" className="orbital-btn hover:text-[#F2F5FA]">
            Home
          </Link>
          <Link href="/planets" className="orbital-btn hover:text-[#F2F5FA]">
            Four Planets
          </Link>
          <Link href="/facts" className="orbital-btn hover:text-[#F2F5FA]">
            Five Space Facts
          </Link>
        </nav>
      </div>
    </footer>
  );
}
