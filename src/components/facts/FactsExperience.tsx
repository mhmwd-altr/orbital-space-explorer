'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { SPACE_FACTS } from '@/data/facts';
import { FactDiagram } from './FactDiagram';

const AmbientSpaceScene = dynamic(
  () => import('@/components/scenes/AmbientSpaceScene'),
  { ssr: false },
);

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function FactsExperience() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <div className="relative min-h-screen bg-[#030509] pt-16">
      {/* Subtle Ambient Deep-Space Starfield Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-65"
      >
        <AmbientSpaceScene />
      </div>

      <div className="relative z-10">
        {/* Editorial Masthead */}
        <section className="safe-px mx-auto max-w-[1280px] pt-14 pb-12 sm:pt-20 sm:pb-16">
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: 'translateY(10px)' }
            }
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
            className="max-w-3xl"
          >
            <p className="font-mono-tech text-[11px] tracking-[0.24em] text-[#8B6CFF] uppercase">
              Cosmic Chronicles · 05 Verified Phenomena
            </p>
            <h1 className="font-display mt-4 text-4xl leading-[1.05] font-light tracking-tight text-[#F2F5FA] sm:text-6xl lg:text-[4.25rem]">
              Five Truths That{' '}
              <span className="font-editorial italic text-[#9EDFFF]">
                Redefine Scale
              </span>
              .
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#98A4BA] sm:text-base">
              Beyond terrestrial intuition, gravity, orbital mechanics, and cosmic
              expansion produce realities stranger than fiction. Every figure below is
              verified against NASA and ESA scientific archives.
            </p>
          </motion.div>
        </section>

        {/* Five Alternating Editorial Bands (Distinct from Planets Exhibition) */}
        <section
          aria-label="Five Space Facts"
          className="safe-px mx-auto max-w-[1280px] pb-20"
        >
          <ol className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {SPACE_FACTS.map((fact, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.li
                  key={fact.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'translateY(14px)' }
                  }
                  whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="py-12 sm:py-16 lg:py-20"
                >
                  <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Visual Schematic & Editorial Index Column */}
                    <div
                      className={`flex flex-col items-start justify-between gap-6 border border-[var(--border-hairline)] bg-[#060A14]/75 p-6 backdrop-blur-sm sm:p-8 lg:col-span-5 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex w-full items-baseline justify-between gap-4">
                        <span className="font-editorial text-5xl leading-none italic text-[#38D9FF]/85 sm:text-6xl">
                          {fact.number}
                        </span>
                        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#647087] uppercase">
                          {fact.category}
                        </span>
                      </div>

                      <div className="flex w-full justify-center py-2">
                        <FactDiagram type={fact.diagramType} />
                      </div>

                      <div className="w-full border-t border-[var(--border-hairline)] pt-4">
                        <p className="font-mono-tech text-2xl font-semibold tracking-tight text-[#F2F5FA] sm:text-3xl">
                          {fact.statValue}
                        </p>
                        <p className="font-mono-tech mt-1 text-[11px] text-[#8C99B0]">
                          {fact.statLabel}
                        </p>
                      </div>
                    </div>

                    {/* Narrative & Scientific Reference Column */}
                    <div
                      className={`min-w-0 lg:col-span-7 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <h2 className="font-display text-2xl leading-snug font-medium tracking-tight text-[#F2F5FA] sm:text-3xl lg:text-4xl">
                        {fact.title}
                      </h2>

                      <p className="font-editorial mt-4 text-xl leading-relaxed italic text-[#BFD4EE] sm:text-2xl">
                        {fact.summary}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#98A4BA] sm:text-base">
                        {fact.detail}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={fact.referenceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="orbital-btn inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#070B14]/80 px-3.5 py-1.5 text-xs text-[#98A4BA] hover:border-[#38D9FF]/50 hover:text-[#38D9FF]"
                        >
                          <span>Reference: {fact.reference}</span>
                          <ExternalLink
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </ol>

          {/* Closing Exhibition Callout */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[var(--border-hairline)] bg-[#060A14]/80 p-7 backdrop-blur-sm sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#38D9FF] uppercase">
                Continue Exploring
              </p>
              <h2 className="font-display mt-2 text-2xl font-medium text-[#F2F5FA] sm:text-3xl">
                Inspect Earth, Mars, Jupiter, and Saturn in 3D.
              </h2>
            </div>

            <Link
              href="/planets"
              className="orbital-btn orbital-btn-lift inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-[#F2F5FA] px-6 py-3 text-sm font-semibold text-[#030509] hover:bg-[#38D9FF]"
            >
              <span>Open Planets Exhibition</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
