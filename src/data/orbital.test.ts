import { describe, expect, it } from 'vitest';
import { PLANETS, getPlanetById } from './planets';
import { SPACE_FACTS } from './facts';

describe('ORBITAL scientific data integrity', () => {
  it('contains exactly the 4 required planets in order: Earth, Mars, Jupiter, Saturn', () => {
    expect(PLANETS).toHaveLength(4);
    expect(PLANETS.map((p) => p.id)).toEqual(['earth', 'mars', 'jupiter', 'saturn']);
    expect(PLANETS.map((p) => p.name)).toEqual(['Earth', 'Mars', 'Jupiter', 'Saturn']);
  });

  it('configures Saturn rings, Earth clouds/night lights, and valid texture paths', () => {
    const earth = getPlanetById('earth');
    const saturn = getPlanetById('saturn');
    expect(earth.hasClouds).toBe(true);
    expect(earth.hasNightLights).toBe(true);
    expect(saturn.hasRings).toBe(true);

    for (const planet of PLANETS) {
      expect(planet.texturePath.startsWith('/textures/')).toBe(true);
      expect(planet.metrics.length).toBeGreaterThanOrEqual(5);
      expect(planet.referenceUrl.startsWith('https://')).toBe(true);
      expect(planet.cameraDistance).toBeGreaterThan(planet.visualScale);
    }
  });

  it('contains exactly 5 scientifically sourced space facts with unique indices', () => {
    expect(SPACE_FACTS).toHaveLength(5);
    expect(SPACE_FACTS.map((f) => f.number)).toEqual(['01', '02', '03', '04', '05']);
    for (const fact of SPACE_FACTS) {
      expect(fact.title.length).toBeGreaterThan(10);
      expect(fact.summary.length).toBeGreaterThan(20);
      expect(fact.referenceUrl.startsWith('https://')).toBe(true);
    }
  });
});
