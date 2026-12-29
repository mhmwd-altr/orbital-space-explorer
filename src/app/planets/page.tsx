import type { Metadata } from 'next';
import { PlanetsExperience } from '@/components/planets/PlanetsExperience';

export const metadata: Metadata = {
  title: 'Four Planets',
  description:
    'Interactive 3D planetary exhibition of Earth, Mars, Jupiter, and Saturn with atmospheric lighting and NASA scientific telemetry.',
};

export default function PlanetsPage() {
  return <PlanetsExperience />;
}
