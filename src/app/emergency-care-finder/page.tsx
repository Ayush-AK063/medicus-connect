import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import EmergencyCareFinder from './components/EmergencyCareFinder';

export const metadata: Metadata = {
  title: 'Emergency Care Finder - MedicusConnect',
  description: 'Find immediate medical assistance near you with real-time wait times, 24/7 facility availability, and emergency room status. Access urgent care centers, trauma facilities, and emergency contacts instantly.',
};

export default function EmergencyCareFinderPage() {
  return (
    <>
      <Header />
      <div className="pt-16">
        <EmergencyCareFinder />
      </div>
    </>
  );
}