'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Move3d,
  RotateCcw,
} from 'lucide-react';
import { PLANETS, getPlanetById, type PlanetId } from '@/data/planets';
import { CosmicFallback } from '@/components/canvas/WebGLBoundary';

const PlanetsExhibitionScene = dynamic(
  () => import('@/components/scenes/PlanetsExhibitionScene'),
  {
    ssr: false,
    loading: () => (
      <CosmicFallback
        accentColor="#38D9FF"
        label="Loading interactive 3D planet scene"
      />
    ),
  },
);

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function PlanetsExperience() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [selectedId, setSelectedId] = useState<PlanetId>('earth');
  const [resetSignal, setResetSignal] = useState(0);

  const activeIndex = PLANETS.findIndex((p) => p.id === selectedId);
  const planet = getPlanetById(selectedId);

  const selectRelative = useCallback(
    (delta: number) => {
      const nextIdx = (activeIndex + delta + PLANETS.length) % PLANETS.length;
      setSelectedId(PLANETS[nextIdx].id);
    },
    [activeIndex],
  );

  // Keyboard shortcuts: Left/Right arrows or 1-4 keys switch planets cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight') {
        selectRelative(1);
      } else if (e.key === 'ArrowLeft') {
        selectRelative(-1);
      } else if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        if (PLANETS[idx]) setSelectedId(PLANETS[idx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectRelative]);

  return (
    <div className="min-h-screen bg-[#030509] pt-16">
      <div className="mx-auto grid max-w-[1520px] lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12">
        {/* LEFT / TOP STAGE: Single Shared Interactive 3D WebGL Observatory */}
        <section
          aria-label="Interactive 3D Planet Stage"
          className="relative flex h-[54svh] min-h-[360px] flex-col justify-between overflow-hidden border-b border-[var(--border-hairline)] bg-[#030509] sm:h-[60svh] lg:sticky lg:top-16 lg:col-span-7 lg:h-[calc(100svh-4rem)] lg:border-e lg:border-b-0"
        >
          {/* Unified WebGL Canvas */}
          <div className="absolute inset-0 z-0">
            <PlanetsExhibitionScene
              planetId={selectedId}
              resetSignal={resetSignal}
            />
          </div>

          {/* Subtle Stage Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[#030509]/90 via-[#030509]/40 to-transparent"
          />

          {/* Top Stage HUD */}
          <div className="pointer-events-none relative z-10 flex items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#070B14]/75 px-3 py-1.5 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: planet.accentColor,
                  boxShadow: `0 0 10px ${planet.accentColor}`,
                }}
              />
              <span
                translate="no"
                className="font-mono-tech text-[11px] tracking-[0.18em] text-[#F2F5FA] uppercase"
              >
                {planet.index} · {planet.designation}
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <span className="hidden items-center gap-1.5 text-[11px] text-[#647087] sm:inline-flex">
                <Move3d className="h-3.5 w-3.5 text-[#38D9FF]/80" aria-hidden="true" />
                Drag to orbit · Scroll to zoom
              </span>
              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                aria-label="Reset camera view"
                className="orbital-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-[#070B14]/80 px-3 py-1.5 text-xs font-medium text-[#D6DFEE] backdrop-blur-sm hover:border-[#38D9FF]/60 hover:text-[#38D9FF]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Bottom Planet Selector Rail */}
          <div className="relative z-10 px-3 pb-4 sm:px-6 sm:pb-6">
            <div
              role="tablist"
              aria-label="Select a planet to inspect"
              className="mx-auto grid max-w-lg grid-cols-4 gap-1 rounded-full border border-white/[0.1] bg-[#070B14]/82 p-1 backdrop-blur-md"
            >
              {PLANETS.map((p) => {
                const isSelected = p.id === selectedId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="planet-dossier-panel"
                    onClick={() => setSelectedId(p.id)}
                    className={`orbital-btn relative flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-2 py-2 text-xs font-medium sm:px-3 sm:text-[13px] ${
                      isSelected
                        ? 'bg-white/[0.12] text-[#F2F5FA]'
                        : 'text-[#8C99B0] hover:bg-white/[0.04] hover:text-[#F2F5FA]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor: p.accentColor,
                        opacity: isSelected ? 1 : 0.45,
                      }}
                    />
                    <span className="truncate">{p.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* RIGHT / BOTTOM SCIENTIFIC EXHIBITION DOSSIER */}
        <section
          id="planet-dossier-panel"
          role="tabpanel"
          aria-live="polite"
          className="flex flex-col justify-between bg-[#050811] px-5 py-6 sm:px-8 sm:py-8 lg:col-span-5 lg:px-9 lg:py-8"
        >
          <div>
            {/* Eyebrow + Step Switcher */}
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#647087] uppercase">
                Planetary Exhibition · {planet.index} / 04
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => selectRelative(-1)}
                  aria-label="Previous planet"
                  className="orbital-btn flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#98A4BA] hover:border-white/30 hover:text-[#F2F5FA]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => selectRelative(1)}
                  aria-label="Next planet"
                  className="orbital-btn flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#98A4BA] hover:border-white/30 hover:text-[#F2F5FA]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Animated Planet Information Transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={planet.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'translateY(8px)' }
                }
                animate={{ opacity: 1, transform: 'translateY(0px)' }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'translateY(-6px)' }
                }
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="mt-4"
              >
                <p
                  className="font-mono-tech text-xs tracking-[0.16em] uppercase"
                  style={{ color: planet.accentColor }}
                >
                  {planet.classification}
                </p>

                <h1 className="font-display mt-1.5 text-4xl font-semibold tracking-tight text-[#F2F5FA] sm:text-5xl">
                  {planet.name}
                </h1>

                <p className="font-editorial mt-1.5 text-xl italic text-[#B4C3DC] sm:text-2xl">
                  {planet.tagline}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#98A4BA] sm:text-[15px]">
                  {planet.description}
                </p>

                {/* Hairline Scientific Telemetry Grid */}
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3.5 border-y border-[var(--border-hairline)] py-4">
                  {planet.metrics.map((m) => (
                    <div key={m.label} className="min-w-0">
                      <dt className="font-mono-tech text-[10px] tracking-[0.15em] text-[#647087] uppercase">
                        {m.label}
                      </dt>
                      <dd className="font-mono-tech mt-1 text-base font-medium text-[#F2F5FA] sm:text-lg">
                        {m.value}
                        {m.unit ? (
                          <span className="ms-1.5 text-[11px] font-normal text-[#8C99B0]">
                            {m.unit}
                          </span>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Atmosphere Line */}
                <div className="mt-5">
                  <h2 className="font-mono-tech text-[10px] tracking-[0.16em] text-[#647087] uppercase">
                    Atmospheric Composition
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C7D1E2] sm:text-sm">
                    {planet.atmosphereSummary}
                  </p>
                </div>

                {/* Verified Scientific Reference */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4 text-xs">
                  <a
                    href={planet.referenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#8C99B0] transition-colors hover:text-[#38D9FF]"
                  >
                    <span>Source: {planet.referenceLabel}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Cross-Link to Space Facts */}
          <div className="mt-8 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5 text-xs">
            <span className="font-mono-tech text-[#647087]">
              Keys 1–4 or ← / → to switch
            </span>
            <Link
              href="/facts"
              className="orbital-btn inline-flex items-center gap-1.5 font-medium text-[#38D9FF] hover:text-[#F2F5FA]"
            >
              <span>Explore Five Space Facts</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
