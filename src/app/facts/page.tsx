import type { Metadata } from 'next';
import { FactsExperience } from '@/components/facts/FactsExperience';

export const metadata: Metadata = {
  title: 'Five Space Facts',
  description:
    'Five scientifically verified wonders of space—from Venusian retrograde days and neutron star density to the 93-billion-light-year observable universe.',
};

export default function FactsPage() {
  return <FactsExperience />;
}
