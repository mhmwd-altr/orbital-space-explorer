'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Compass, Move3d, Sparkles } from 'lucide-react';
import { CosmicFallback } from '@/components/canvas/WebGLBoundary';

const HeroEarthScene = dynamic(
  () => import('@/components/scenes/HeroEarthScene'),
  {
    ssr: false,
    loading: () => (
      <CosmicFallback accentColor="#38D9FF" label="Loading 3D Earth scene" />
    ),
  },
);

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function HomeExperience() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, transform: 'translateY(12px)' },
    animate: { opacity: 1, transform: 'translateY(0px)' },
    transition: {
      duration: 0.28,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_OUT,
    },
  });

  return (
    <div className="relative bg-[#030509]">
      {/* FULL-SCREEN CINEMATIC 3D HERO */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-16">
        {/* Full-bleed Interactive 3D Earth Canvas */}
        <div className="absolute inset-0 z-0">
          <HeroEarthScene />
        </div>

        {/* Restrained directional readability scrim (preserves Earth luminance on right & lower mobile) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(3,5,9,0.88)_0%,rgba(3,5,9,0.68)_38%,rgba(3,5,9,0.12)_66%,rgba(3,5,9,0.72)_100%)] lg:bg-[linear-gradient(90deg,rgba(3,5,9,0.92)_0%,rgba(3,5,9,0.72)_34%,rgba(3,5,9,0.14)_62%,rgba(3,5,9,0.04)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[#030509] via-[#030509]/45 to-transparent"
        />

        {/* Hero Editorial Content */}
        <div className="safe-px pointer-events-none relative z-10 mx-auto flex w-full max-w-[1520px] flex-1 flex-col justify-start pt-8 pb-6 sm:justify-center sm:pt-10 lg:py-16">
          <div className="pointer-events-auto max-w-xl">
            {/* Orbital Telemetry Eyebrow */}
            <motion.div
              {...reveal(0.02)}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#070B14]/75 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#38D9FF] shadow-[0_0_8px_#38D9FF]"
              />
              <span
                translate="no"
                className="font-mono-tech text-[10px] tracking-[0.2em] text-[#98A4BA] uppercase sm:text-[11px]"
              >
                SOL-III · ORBITAL EXHIBITION
              </span>
            </motion.div>

            {/* Primary Display Title */}
            <motion.h1
              {...reveal(0.07)}
              className="font-display text-5xl leading-[0.98] font-light tracking-[-0.03em] text-[#F2F5FA] sm:text-7xl lg:text-[5.25rem]"
            >
              <span translate="no" className="block font-semibold tracking-[0.08em]">
                ORBITAL
              </span>
              <span className="font-editorial mt-1 block text-4xl font-normal italic tracking-normal text-[#9EDFFF] sm:text-6xl lg:text-[4.1rem]">
                Beyond the Ordinary.
              </span>
            </motion.h1>

            {/* Concise Editorial Intro */}
            <motion.p
              {...reveal(0.13)}
              className="mt-5 max-w-md text-sm leading-relaxed text-[#B2BDD0] sm:mt-6 sm:text-base"
            >
              Step into low Earth orbit and traverse four iconic worlds of our Solar
              System. Inspect real atmospheric illumination, planetary scale, and five
              extraordinary cosmic truths.
            </motion.p>

            {/* Primary Navigation CTAs */}
            <motion.div
              {...reveal(0.19)}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8"
            >
              <Link
                href="/planets"
                className="orbital-btn orbital-btn-lift group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#F2F5FA] px-6 py-3 text-sm font-semibold text-[#030509] hover:bg-[#38D9FF]"
              >
                <span>Explore Four Planets</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/facts"
                className="orbital-btn orbital-btn-lift inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/18 bg-[#070B14]/70 px-6 py-3 text-sm font-medium text-[#F2F5FA] backdrop-blur-sm hover:border-[#38D9FF]/60 hover:text-[#38D9FF]"
              >
                <span>Five Space Facts</span>
              </Link>
            </motion.div>

            {/* Subtle 3D Interaction Affordance */}
            <motion.p
              {...reveal(0.24)}
              className="mt-5 hidden items-center gap-2 text-xs text-[#647087] sm:inline-flex"
            >
              <Move3d className="h-3.5 w-3.5 text-[#38D9FF]/80" aria-hidden="true" />
              <span>Drag the globe to inspect Earth’s sunlit horizon and night lights</span>
            </motion.p>
          </div>
        </div>

        {/* Bottom Orbital Telemetry Strip */}
        <motion.div
          {...reveal(0.26)}
          className="safe-px pointer-events-none relative z-10 mx-auto w-full max-w-[1520px] pb-6 sm:pb-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.08] pt-4">
            <div className="grid grid-cols-3 gap-5 sm:gap-10">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#647087] uppercase">
                  Mean Radius
                </p>
                <p className="font-mono-tech mt-0.5 text-xs font-medium text-[#F2F5FA] sm:text-sm">
                  6,371 km
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#647087] uppercase">
                  Orbital Speed
                </p>
                <p className="font-mono-tech mt-0.5 text-xs font-medium text-[#F2F5FA] sm:text-sm">
                  29.78 km/s
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#647087] uppercase">
                  Axial Tilt
                </p>
                <p className="font-mono-tech mt-0.5 text-xs font-medium text-[#38D9FF] sm:text-sm">
                  23.44°
                </p>
              </div>
            </div>

            <p className="font-mono-tech hidden text-[11px] tracking-[0.14em] text-[#647087] uppercase md:block">
              149.6M KM FROM SOL · DAY / NIGHT TERMINATOR LIVE
            </p>
          </div>
        </motion.div>
      </section>

      {/* BELOW-THE-FOLD EDITORIAL GATEWAY (Minimal, Asymmetric, High-Contrast) */}
      <section className="relative z-10 border-t border-[var(--border-hairline)] bg-[#030509] py-20 sm:py-28">
        <div className="safe-px mx-auto max-w-[1520px]">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#38D9FF] uppercase">
              Curated Chapters
            </p>
            <h2 className="font-display mt-3 text-3xl font-light tracking-tight text-[#F2F5FA] sm:text-4xl lg:text-5xl">
              Two perspectives on the{' '}
              <span className="font-editorial italic text-[#9EDFFF]">cosmic scale</span>.
            </h2>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--border-hairline)] md:grid-cols-2">
            {/* Chapter 01 — Planets */}
            <Link
              href="/planets"
              className="group relative flex flex-col justify-between bg-[#030509] p-7 transition-colors duration-200 hover:bg-[#070C17] sm:p-10 lg:p-12"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-4xl italic text-[#38D9FF]/80 sm:text-5xl">
                    01
                  </span>
                  <Compass
                    className="h-5 w-5 text-[#647087] transition-colors group-hover:text-[#38D9FF]"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-mono-tech mt-6 text-[11px] tracking-[0.2em] text-[#647087] uppercase">
                  Interactive 3D Exhibition
                </p>
                <h3 className="font-display mt-2 text-2xl font-medium text-[#F2F5FA] sm:text-3xl">
                  Four Worlds of the Solar System
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#98A4BA]">
                  Orbit Earth, Mars, Jupiter, and ringed Saturn inside a single unified
                  3D observatory with live telemetry sourced from NASA Planetary Fact
                  Sheets.
                </p>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#38D9FF]">
                <span>Enter Planetary Exhibition</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>

            {/* Chapter 02 — Space Facts */}
            <Link
              href="/facts"
              className="group relative flex flex-col justify-between bg-[#030509] p-7 transition-colors duration-200 hover:bg-[#070C17] sm:p-10 lg:p-12"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-4xl italic text-[#8B6CFF]/90 sm:text-5xl">
                    02
                  </span>
                  <Sparkles
                    className="h-5 w-5 text-[#647087] transition-colors group-hover:text-[#8B6CFF]"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-mono-tech mt-6 text-[11px] tracking-[0.2em] text-[#647087] uppercase">
                  Scientific Chronicles
                </p>
                <h3 className="font-display mt-2 text-2xl font-medium text-[#F2F5FA] sm:text-3xl">
                  Five Extraordinary Space Facts
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#98A4BA]">
                  From retrograde Venusian days to neutron star densities and the 93-billion
                  light-year observable horizon—five verified facts told through visual
                  schematics.
                </p>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#B8A6FF]">
                <span>Read Cosmic Chronicles</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
