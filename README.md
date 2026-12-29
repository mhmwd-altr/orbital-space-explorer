# ORBITAL — Beyond the Ordinary.

An interactive cinematic 3D space exploration experience built with **Next.js App Router**, **React Three Fiber**, **Three.js**, **Custom GLSL Shaders**, **Tailwind CSS**, and **Motion**.

---

## Live Demo

- **Live Demo (Vercel Production):** https://orbital-space-explorer-iota.vercel.app
- **GitHub Repository:** https://github.com/mhmwd-altr/orbital-space-explorer

---

## Screenshots

### Home — Full-Screen 3D Earth (Desktop & Mobile)
![ORBITAL Home Desktop](docs/screenshots/home-desktop.png)

<p align="center">
  <img src="docs/screenshots/home-mobile.png" alt="ORBITAL Home Mobile (375px)" width="320" />
</p>

### Planetary Exhibition — Earth & Ringed Saturn
| Earth (`SOL-III`) | Saturn (`SOL-VI`) |
| --- | --- |
| ![ORBITAL Planets — Earth](docs/screenshots/planets-earth.png) | ![ORBITAL Planets — Saturn](docs/screenshots/planets-saturn.png) |

### Cosmic Chronicles — Five Verified Space Facts
![ORBITAL Five Space Facts](docs/screenshots/facts-desktop.png)

---

## Features

- **Home (`/`) — Cinematic 3D Earth:** Full-viewport interactive WebGL Earth with a custom GLSL day/night solar terminator shader, ocean specular glint, glowing night-side city lights, drifting translucent cloud canopy, soft BackSide Fresnel atmospheric limb scattering, spectral deep-space starfield, pointer-reactive parallax, and drag-to-orbit controls.
- **Planets (`/planets`) — Four-Planet Interactive Exhibition:** Explore **Earth**, **Mars**, **Jupiter**, and **Saturn** inside a single shared WebGL `<Canvas>` with smooth camera framing transitions, radial UV-mapped translucent planetary rings for Saturn, drag-to-orbit & zoom controls, Reset View, keyboard shortcuts (`1–4`, `←`/`→`), and NASA-sourced scientific telemetry.
- **Space Facts (`/facts`) — Five Verified Cosmic Wonders:** Asymmetric editorial magazine layout over an ambient deep-space starfield featuring five NASA/ESA-verified phenomena, bespoke minimalist astronomical SVG schematics, and direct scientific references.
- **Responsive & Accessible:** Tested across `320px`, `375px`, `414px`, `768px`, `1024px`, `1440px`, and `1920px` viewports with `0 px` horizontal overflow, adaptive WebGL pixel ratio (`PerformanceMonitor`), WebGL error boundary and CSS cosmic fallback, and full `prefers-reduced-motion` support.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router, static prerendering)
- **UI & Types:** React 19, TypeScript 5 (strict mode)
- **3D Engine:** Three.js (`0.188`), `@react-three/fiber` (`9.8`), `@react-three/drei` (`10.7`), custom GLSL ES 3.00 shaders
- **Styling & Motion:** Tailwind CSS 4, Motion (`15.x`), Lucide React
- **Testing:** Vitest 3

---

## Architecture

```text
ORBITAL/
├── docs/
│   └── screenshots/              # Verified desktop & mobile captures
├── public/
│   └── textures/                 # 2K equirectangular planetary maps (CC BY 4.0)
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Global typography, dark cosmic theme, header & footer
│   │   ├── globals.css           # Design tokens, focus states & motion curves
│   │   ├── page.tsx              # / — Home (3D Earth hero & chapter gateway)
│   │   ├── planets/page.tsx      # /planets — Four Planets exhibition
│   │   └── facts/page.tsx        # /facts — Five Space Facts editorial
│   ├── components/
│   │   ├── canvas/               # Client-only SceneCanvas, PerformanceMonitor, WebGLBoundary
│   │   ├── scenes/               # HeroEarthScene, PlanetsExhibitionScene, AmbientSpaceScene,
│   │   │                         # EarthModel, SaturnRings, Starfield & custom GLSL shaders
│   │   ├── home/                 # HomeExperience
│   │   ├── planets/              # PlanetsExperience
│   │   ├── facts/                # FactsExperience & custom SVG FactDiagram schematics
│   │   └── layout/               # SiteHeader, SiteFooter, MotionProvider
│   └── data/
│       ├── planets.ts            # NASA-verified Earth, Mars, Jupiter & Saturn telemetry
│       ├── facts.ts              # Five NASA/ESA-verified cosmic facts
│       └── orbital.test.ts       # Vitest data integrity checks
├── next.config.ts
├── package.json
└── tsconfig.json
```

All 3D WebGL scenes are strictly isolated in `'use client'` modules loaded dynamically via `next/dynamic(..., { ssr: false })` with styled cosmic fallbacks, proper disposal of procedural geometries/materials, and zero backend or external runtime API dependencies.

---

## Scientific References

- **Earth, Mars, Jupiter & Saturn Measurements:** [NASA Planetary Fact Sheets](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) (NASA Goddard Space Flight Center)
- **Venus Retrograde Rotation:** [NASA Solar System Exploration — Venus Facts](https://science.nasa.gov/venus/venus-facts/)
- **Neutron Star Density:** [NASA Imagine the Universe — Neutron Stars](https://imagine.gsfc.nasa.gov/science/objects/neutron_stars1.html)
- **Milky Way Galactic Year:** [NASA Science — Our Milky Way Galaxy](https://science.nasa.gov/universe/galaxies/)
- **Observable Universe Horizon:** [NASA WMAP & ESA Planck Cosmology Overview](https://map.gsfc.nasa.gov/universe/uni_age.html)

---

## Asset Credits & Licenses

- **2K Planetary Surface, Cloud, Night-Light & Ring Textures:** Created by [Solar System Scope](https://www.solarsystemscope.com/textures/), distributed under the **Creative Commons Attribution 4.0 International (CC BY 4.0)** license (`https://creativecommons.org/licenses/by/4.0/`).
  - Files used: `2k_earth_daymap.jpg`, `2k_earth_nightmap.jpg`, `2k_earth_clouds.jpg`, `2k_mars.jpg`, `2k_jupiter.jpg`, `2k_saturn.jpg`, `2k_saturn_ring_alpha.png`.
- **Fonts:** Outfit, Instrument Serif, Plus Jakarta Sans, and JetBrains Mono via Google Fonts (`next/font/google`).

---

## Local Installation & Commands

### Prerequisites

- **Node.js** 18+ (verified on Node.js v24 LTS) and **npm**

### Setup & Run

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Run unit tests (Vitest)
npm test

# Run TypeScript checks
npm run typecheck

# Build & start production server
npm run build
npm start
```

---

## Author

Built and published by [@mhmwd-altr](https://github.com/mhmwd-altr).
