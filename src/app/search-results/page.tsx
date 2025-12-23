import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import SearchResultsInteractive from './components/SearchResultsInteractive';

export const metadata: Metadata = {
  title: 'Search Results - MedicusConnect',
  description:
    'Browse comprehensive healthcare facility listings with advanced filtering, real-time availability, specialty-based search, and insurance compatibility. Compare facilities side-by-side and find the perfect healthcare provider for your needs.',
};

export default function SearchResultsPage() {
  return (
    <>
      <Header />
      <SearchResultsInteractive />
    </>
  );
}