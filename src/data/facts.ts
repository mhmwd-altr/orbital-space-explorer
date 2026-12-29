export interface SpaceFact {
  id: string;
  number: string;
  category: string;
  title: string;
  statValue: string;
  statLabel: string;
  summary: string;
  detail: string;
  reference: string;
  referenceUrl: string;
  diagramType: 'venus-orbit' | 'neutron-density' | 'saturn-buoyancy' | 'galactic-orbit' | 'cosmic-horizon';
}

export const SPACE_FACTS: readonly SpaceFact[] = [
  {
    id: 'venus-day-year',
    number: '01',
    category: 'Orbital Mechanics',
    title: 'A Sidereal Day on Venus Outlasts Its Entire Year',
    statValue: '243 vs. 225',
    statLabel: 'Earth days (rotation vs. orbit)',
    summary:
      'Venus spins backward so slowly that it finishes an entire lap around the Sun before completing a single 360-degree turn on its own axis.',
    detail:
      'Unlike most planets, Venus rotates retrograde (clockwise when viewed from above Earth’s north pole), taking 243 Earth days per sidereal rotation while orbiting the Sun every 224.7 Earth days. Combined with its orbit, sunrise to sunrise lasts 117 Earth days.',
    reference: 'NASA Solar System Exploration — Venus Facts',
    referenceUrl: 'https://science.nasa.gov/venus/venus-facts/',
    diagramType: 'venus-orbit',
  },
  {
    id: 'neutron-star-density',
    number: '02',
    category: 'Relativistic Astrophysics',
    title: 'A Teaspoon of Neutron Star Matter Weighs Billions of Tons',
    statValue: '~1–4B tons',
    statLabel: 'estimated mass per 5 mL teaspoon',
    summary:
      'When a massive star collapses in a core-collapse supernova, gravity crushes protons and electrons into a city-sized sphere of degenerate neutrons.',
    detail:
      'Packing roughly 1.4 to 2 solar masses into a diameter of only ~20 kilometers produces nuclear densities around 4 × 10¹⁷ kg/m³—comparable to squeezing the entire human population into the volume of a sugar cube.',
    reference: 'NASA Imagine the Universe — Neutron Stars',
    referenceUrl: 'https://imagine.gsfc.nasa.gov/science/objects/neutron_stars1.html',
    diagramType: 'neutron-density',
  },
  {
    id: 'saturn-low-density',
    number: '03',
    category: 'Planetary Physics',
    title: 'Saturn’s Average Density Is Lower Than Liquid Water',
    statValue: '0.687 g/cm³',
    statLabel: 'vs. 1.00 g/cm³ liquid water',
    summary:
      'Despite spanning nine times the diameter of Earth, Saturn is the only planet in our Solar System with a mean bulk density less than water.',
    detail:
      'Because Saturn is composed predominantly of light hydrogen and helium gas surrounding a compact core, its overall density falls 31% below liquid water—whereas rocky Earth averages 5.51 g/cm³.',
    reference: 'NASA Planetary Fact Sheet — Saturn',
    referenceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html',
    diagramType: 'saturn-buoyancy',
  },
  {
    id: 'galactic-year',
    number: '04',
    category: 'Galactic Dynamics',
    title: 'One Cosmic Year Around the Milky Way Takes ~230 Million Years',
    statValue: '~230M yrs',
    statLabel: 'at ~828,000 km/h orbital speed',
    summary:
      'Even hurtling around the Milky Way’s center at roughly 230 kilometers per second, our Solar System completes just one orbit every 225–250 million Earth years.',
    detail:
      'The last time Earth occupied its current position in the Milky Way, early dinosaurs were only beginning to emerge during the Triassic Period. Over its 4.6-billion-year lifetime, the Sun has completed roughly 20 galactic orbits.',
    reference: 'NASA Science — Our Milky Way Galaxy',
    referenceUrl: 'https://science.nasa.gov/universe/galaxies/',
    diagramType: 'galactic-orbit',
  },
  {
    id: 'observable-universe-diameter',
    number: '05',
    category: 'Cosmology',
    title: 'The Observable Universe Stretches ~93 Billion Light-Years Across',
    statValue: '93B ly',
    statLabel: 'diameter of a 13.8B-year-old cosmos',
    summary:
      'Although the universe is 13.8 billion years old, cosmic expansion has carried the most distant visible light-emitting regions roughly 46.5 billion light-years away in every direction.',
    detail:
      'Space itself expands faster than light over cosmological distances without violating special relativity. Light emitted near the cosmic microwave background has traveled for nearly 13.8 billion years while its source receded to the current ~93-billion-light-year horizon.',
    reference: 'NASA WMAP & ESA Planck Cosmology Overview',
    referenceUrl: 'https://map.gsfc.nasa.gov/universe/uni_age.html',
    diagramType: 'cosmic-horizon',
  },
] as const;
