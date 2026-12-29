export type PlanetId = 'earth' | 'mars' | 'jupiter' | 'saturn';

export interface PlanetMetric {
  label: string;
  value: string;
  unit?: string;
}

export interface PlanetData {
  id: PlanetId;
  index: string;
  name: string;
  designation: string;
  classification: string;
  tagline: string;
  description: string;
  atmosphereSummary: string;
  accentColor: string;
  atmosphereColor: string;
  atmosphereIntensity: number;
  axialTiltDeg: number;
  rotationSpeed: number;
  visualScale: number;
  cameraDistance: number;
  hasClouds?: boolean;
  hasNightLights?: boolean;
  hasRings?: boolean;
  texturePath: string;
  metrics: PlanetMetric[];
  referenceLabel: string;
  referenceUrl: string;
}

export const PLANETS: readonly PlanetData[] = [
  {
    id: 'earth',
    index: '01',
    name: 'Earth',
    designation: 'SOL-III',
    classification: 'Terrestrial Ocean World',
    tagline: 'A dynamic biosphere shielded by nitrogen, oxygen, and a global magnetosphere.',
    description:
      'Earth is the densest planet in the Solar System and the only known world harboring liquid surface oceans and life. Active plate tectonics recycle its crust while Rayleigh scattering in its upper atmosphere creates the unmistakable cyan-blue horizon glow seen from orbit.',
    atmosphereSummary: '78% Nitrogen (N₂), 21% Oxygen (O₂), 1% Argon & trace gases',
    accentColor: '#38D9FF',
    atmosphereColor: '#42B8FF',
    atmosphereIntensity: 1.05,
    axialTiltDeg: 23.44,
    rotationSpeed: 0.085,
    visualScale: 1.5,
    cameraDistance: 5.7,
    hasClouds: true,
    hasNightLights: true,
    texturePath: '/textures/2k_earth_daymap.jpg',
    metrics: [
      { label: 'Mean Radius', value: '6,371', unit: 'km' },
      { label: 'Solar Distance', value: '149.6M', unit: 'km · 1.00 AU' },
      { label: 'Orbital Period', value: '365.25', unit: 'Earth days' },
      { label: 'Sidereal Day', value: '23h 56m' },
      { label: 'Mean Surface Temp', value: '15', unit: '°C' },
      { label: 'Natural Moons', value: '1', unit: 'Moon' },
    ],
    referenceLabel: 'NASA Planetary Fact Sheet — Earth',
    referenceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html',
  },
  {
    id: 'mars',
    index: '02',
    name: 'Mars',
    designation: 'SOL-IV',
    classification: 'Terrestrial Desert World',
    tagline: 'Iron-oxide plains carved by ancient river valleys and giant shield volcanoes.',
    description:
      'Mars owes its unmistakable rust-red hue to iron-oxide dust blanketing volcanic basalt plains. Home to Olympus Mons—the tallest volcano in the Solar System—and the 4,000 km Valles Marineris canyon, Mars retains seasonal polar ice caps beneath a tenuous carbon dioxide sky.',
    atmosphereSummary: '95.3% Carbon Dioxide (CO₂), 2.6% Nitrogen (N₂), 1.9% Argon',
    accentColor: '#F07148',
    atmosphereColor: '#E87B50',
    atmosphereIntensity: 0.58,
    axialTiltDeg: 25.19,
    rotationSpeed: 0.082,
    visualScale: 1.38,
    cameraDistance: 5.3,
    texturePath: '/textures/2k_mars.jpg',
    metrics: [
      { label: 'Mean Radius', value: '3,389.5', unit: 'km' },
      { label: 'Solar Distance', value: '227.9M', unit: 'km · 1.52 AU' },
      { label: 'Orbital Period', value: '687', unit: 'Earth days' },
      { label: 'Sidereal Day', value: '24h 37m' },
      { label: 'Mean Surface Temp', value: '-65', unit: '°C' },
      { label: 'Natural Moons', value: '2', unit: 'Phobos, Deimos' },
    ],
    referenceLabel: 'NASA Planetary Fact Sheet — Mars',
    referenceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html',
  },
  {
    id: 'jupiter',
    index: '03',
    name: 'Jupiter',
    designation: 'SOL-V',
    classification: 'Gas Giant',
    tagline: 'A colossal banded powerhouse spinning once every ten hours.',
    description:
      'More than twice as massive as all other planets combined, Jupiter is sculpted by counter-flowing ammonia cloud belts driven by rapid rotation and internal heat. Its signature Great Red Spot is a high-pressure anticyclonic storm larger than Earth that has raged for centuries.',
    atmosphereSummary: '~90% Hydrogen (H₂), ~10% Helium (He), trace methane & ammonia',
    accentColor: '#E8A86C',
    atmosphereColor: '#D9A679',
    atmosphereIntensity: 0.65,
    axialTiltDeg: 3.13,
    rotationSpeed: 0.16,
    visualScale: 1.64,
    cameraDistance: 6.1,
    texturePath: '/textures/2k_jupiter.jpg',
    metrics: [
      { label: 'Mean Radius', value: '69,911', unit: 'km' },
      { label: 'Solar Distance', value: '778.5M', unit: 'km · 5.20 AU' },
      { label: 'Orbital Period', value: '11.86', unit: 'Earth years' },
      { label: 'Sidereal Day', value: '9h 55m' },
      { label: 'Cloud-Top Temp', value: '-110', unit: '°C (1 bar)' },
      { label: 'Confirmed Moons', value: '95', unit: 'Galilean + 91' },
    ],
    referenceLabel: 'NASA Planetary Fact Sheet — Jupiter',
    referenceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html',
  },
  {
    id: 'saturn',
    index: '04',
    name: 'Saturn',
    designation: 'SOL-VI',
    classification: 'Ringed Gas Giant',
    tagline: 'A golden low-density giant encircled by crystalline ice rings.',
    description:
      'Saturn is renowned for its expansive ring system spanning over 280,000 km yet averaging only tens of meters thick—composed almost entirely of water-ice particles and rocky debris separated by resonant gaps such as the Cassini Division.',
    atmosphereSummary: '~96% Hydrogen (H₂), ~3% Helium (He), trace methane & ammonia',
    accentColor: '#E5C687',
    atmosphereColor: '#DEC48C',
    atmosphereIntensity: 0.55,
    axialTiltDeg: 26.73,
    rotationSpeed: 0.135,
    visualScale: 1.28,
    cameraDistance: 7.75,
    hasRings: true,
    texturePath: '/textures/2k_saturn.jpg',
    metrics: [
      { label: 'Mean Radius', value: '58,232', unit: 'km' },
      { label: 'Solar Distance', value: '1.43B', unit: 'km · 9.58 AU' },
      { label: 'Orbital Period', value: '29.45', unit: 'Earth years' },
      { label: 'Sidereal Day', value: '10h 33m' },
      { label: 'Cloud-Top Temp', value: '-140', unit: '°C (1 bar)' },
      { label: 'Confirmed Moons', value: '146', unit: 'Titan, Enceladus…' },
    ],
    referenceLabel: 'NASA Planetary Fact Sheet — Saturn',
    referenceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html',
  },
] as const;

export function getPlanetById(id: PlanetId): PlanetData {
  return PLANETS.find((p) => p.id === id) ?? PLANETS[0];
}
