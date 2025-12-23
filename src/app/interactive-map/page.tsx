import type { Metadata } from 'next';
import InteractiveMapClient from './components/InteractiveMapClient';

export const metadata: Metadata = {
  title: 'Interactive Map - MedicusConnect',
  description:
    'Explore healthcare facilities on an interactive map with real-time availability, route planning, and traffic-aware directions to find the best medical care near you.',
};

export default function InteractiveMapPage() {
  return <InteractiveMapClient />;
}