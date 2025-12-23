'use client';

import { useState, useEffect } from 'react';
import FilterSidebar from './FilterSidebar';
import SearchHeader from './SearchHeader';
import SortBar from './SortBar';
import FacilityCard from './FacilityCard';
import ComparisonModal from './ComparisonModal';
import Icon from '@/components/ui/AppIcon';

interface Facility {
  id: string;
  name: string;
  type: string;
  specialty: string[];
  image: string;
  alt: string;
  rating: number;
  reviewCount: number;
  distance: string;
  address: string;
  phone: string;
  status: 'open' | 'closed' | 'emergency';
  waitTime?: string;
  insurance: string[];
  verified: boolean;
  emergency24x7: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

const SearchResultsInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [searchQuery, setSearchQuery] = useState('General Medicine');
  const [location, setLocation] = useState('New York, NY');
  const [currentView, setCurrentView] = useState<'list' | 'map'>('list');
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForComparison, setSelectedForComparison] = useState<string[]>([]);
  const [savedFacilities, setSavedFacilities] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockFacilities: Facility[] = [
  {
    id: '1',
    name: 'Mount Sinai Hospital',
    type: 'General Hospital',
    specialty: ['General Medicine', 'Emergency Care', 'Cardiology', 'Neurology'],
    image: "https://images.unsplash.com/photo-1656932867014-1f86699fc7c4",
    alt: 'Modern hospital building exterior with glass facade and emergency entrance',
    rating: 4.8,
    reviewCount: 2847,
    distance: '0.8 mi',
    address: '1468 Madison Avenue, New York, NY 10029',
    phone: '(212) 241-6500',
    status: 'open',
    waitTime: '15-20 min',
    insurance: ['Blue Cross Blue Shield', 'Aetna', 'UnitedHealthcare', 'Medicare'],
    verified: true,
    emergency24x7: true,
    coordinates: { lat: 40.7902, lng: -73.9520 }
  },
  {
    id: '2',
    name: 'NYU Langone Health',
    type: 'Academic Medical Center',
    specialty: ['General Medicine', 'Pediatrics', 'Orthopedics', 'Dermatology'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b7d20916-1764699659527.png",
    alt: 'Large medical center complex with multiple buildings and landscaped grounds',
    rating: 4.9,
    reviewCount: 3521,
    distance: '1.2 mi',
    address: '550 First Avenue, New York, NY 10016',
    phone: '(212) 263-7300',
    status: 'emergency',
    waitTime: '10-15 min',
    insurance: ['Blue Cross Blue Shield', 'Cigna', 'UnitedHealthcare', 'Medicare', 'Medicaid'],
    verified: true,
    emergency24x7: true,
    coordinates: { lat: 40.7425, lng: -73.9738 }
  },
  {
    id: '3',
    name: 'NewYork-Presbyterian Hospital',
    type: 'Teaching Hospital',
    specialty: ['General Medicine', 'Cardiology', 'Neurology', 'Oncology'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18e5ccfaa-1766083990682.png",
    alt: 'Hospital interior showing modern medical equipment and clean white corridors',
    rating: 4.7,
    reviewCount: 4156,
    distance: '1.5 mi',
    address: '525 East 68th Street, New York, NY 10065',
    phone: '(212) 746-5454',
    status: 'open',
    waitTime: '20-25 min',
    insurance: ['Aetna', 'UnitedHealthcare', 'Cigna', 'Medicare'],
    verified: true,
    emergency24x7: true,
    coordinates: { lat: 40.7648, lng: -73.9542 }
  },
  {
    id: '4',
    name: 'Lenox Hill Hospital',
    type: 'Community Hospital',
    specialty: ['General Medicine', 'Emergency Care', 'Surgery', 'Maternity'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15dec0233-1765232344550.png",
    alt: 'Hospital emergency room entrance with ambulance bay and red cross signage',
    rating: 4.6,
    reviewCount: 1923,
    distance: '2.1 mi',
    address: '100 East 77th Street, New York, NY 10075',
    phone: '(212) 434-2000',
    status: 'open',
    waitTime: '25-30 min',
    insurance: ['Blue Cross Blue Shield', 'Aetna', 'Medicare', 'Medicaid'],
    verified: true,
    emergency24x7: false,
    coordinates: { lat: 40.7738, lng: -73.9595 }
  },
  {
    id: '5',
    name: 'Memorial Sloan Kettering Cancer Center',
    type: 'Specialty Hospital',
    specialty: ['Oncology', 'Hematology', 'Radiation Therapy', 'Surgery'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15371cc13-1765108662930.png",
    alt: 'Modern cancer treatment center with advanced medical technology and patient care areas',
    rating: 4.9,
    reviewCount: 2634,
    distance: '1.8 mi',
    address: '1275 York Avenue, New York, NY 10065',
    phone: '(212) 639-2000',
    status: 'open',
    insurance: ['Blue Cross Blue Shield', 'Aetna', 'UnitedHealthcare', 'Cigna', 'Medicare'],
    verified: true,
    emergency24x7: false,
    coordinates: { lat: 40.7644, lng: -73.9553 }
  },
  {
    id: '6',
    name: 'Hospital for Special Surgery',
    type: 'Orthopedic Hospital',
    specialty: ['Orthopedics', 'Rheumatology', 'Sports Medicine', 'Physical Therapy'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1510bed8a-1764673562941.png",
    alt: 'Orthopedic hospital rehabilitation center with physical therapy equipment',
    rating: 4.8,
    reviewCount: 1876,
    distance: '1.9 mi',
    address: '535 East 70th Street, New York, NY 10021',
    phone: '(212) 606-1000',
    status: 'open',
    waitTime: '30-35 min',
    insurance: ['Aetna', 'UnitedHealthcare', 'Cigna', 'Medicare'],
    verified: true,
    emergency24x7: false,
    coordinates: { lat: 40.7676, lng: -73.9545 }
  }];


  const [displayedFacilities, setDisplayedFacilities] = useState(mockFacilities);

  const handleFilterChange = (filters: Record<string, string[]>) => {
    setActiveFilters(filters);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleLocationChange = (newLocation: string) => {
    setLocation(newLocation);
  };

  const handleSortChange = (sortBy: string) => {
    console.log('Sort by:', sortBy);
  };

  const handleViewChange = (view: 'list' | 'map') => {
    setCurrentView(view);
  };

  const handleCompareToggle = () => {
    setCompareMode(!compareMode);
    if (compareMode) {
      setSelectedForComparison([]);
    }
  };

  const handleFacilitySelect = (id: string) => {
    if (selectedForComparison.includes(id)) {
      setSelectedForComparison(selectedForComparison.filter((fId) => fId !== id));
    } else {
      if (selectedForComparison.length < 4) {
        setSelectedForComparison([...selectedForComparison, id]);
      }
    }
  };

  const handleSaveFacility = (id: string) => {
    if (savedFacilities.includes(id)) {
      setSavedFacilities(savedFacilities.filter((fId) => fId !== id));
    } else {
      setSavedFacilities([...savedFacilities, id]);
    }
  };

  const handleShowComparison = () => {
    setShowComparison(true);
  };

  const handleCloseComparison = () => {
    setShowComparison(false);
  };

  const handleRemoveFromComparison = (id: string) => {
    setSelectedForComparison(selectedForComparison.filter((fId) => fId !== id));
  };

  const selectedFacilities = mockFacilities.filter((f) => selectedForComparison.includes(f.id));

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="w-full pt-20 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-card rounded-lg shadow-card border border-border p-6 mb-6 animate-pulse">
              <div className="h-12 bg-muted rounded-lg mb-4" />
              <div className="h-8 bg-muted rounded-lg w-1/3" />
            </div>
            <div className="flex gap-6">
              <div className="hidden lg:block w-80">
                <div className="bg-card rounded-lg shadow-card border border-border p-6 animate-pulse">
                  <div className="h-8 bg-muted rounded-lg mb-4" />
                  <div className="space-y-3">
                    {[...Array(6)].map((_, i) =>
                    <div key={i} className="h-6 bg-muted rounded-lg" />
                    )}
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-4">
                {[...Array(3)].map((_, i) =>
                <div key={i} className="bg-card rounded-lg shadow-card border border-border p-6 animate-pulse">
                    <div className="h-48 bg-muted rounded-lg" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full pt-20 px-4 lg:px-6 pb-8">
        <div className="max-w-7xl mx-auto">
          <SearchHeader
            onSearch={handleSearch}
            onLocationChange={handleLocationChange}
            initialQuery={searchQuery}
            initialLocation={location}
            resultCount={displayedFacilities.length} />


          <SortBar
            onSortChange={handleSortChange}
            onViewChange={handleViewChange}
            currentView={currentView}
            onCompareToggle={handleCompareToggle}
            compareMode={compareMode}
            selectedCount={selectedForComparison.length} />


          <button
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="lg:hidden w-full flex items-center justify-center space-x-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-heading font-semibold mb-4 shadow-sm">

            <Icon name="AdjustmentsHorizontalIcon" size={20} />
            <span>Filters</span>
            {Object.values(activeFilters).reduce((sum, filters) => sum + filters.length, 0) > 0 &&
            <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs font-mono rounded-full">
                {Object.values(activeFilters).reduce((sum, filters) => sum + filters.length, 0)}
              </span>
            }
          </button>

          <div className="flex flex-col lg:flex-row gap-6">
            <div
              className={`${
              isMobileFilterOpen ? 'block' : 'hidden'} lg:block fixed lg:static inset-0 z-40 lg:z-auto bg-background lg:bg-transparent pt-20 lg:pt-0`
              }>

              <div className="h-full overflow-y-auto p-4 lg:p-0">
                <FilterSidebar onFilterChange={handleFilterChange} activeFilters={activeFilters} />
              </div>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="lg:hidden fixed bottom-4 right-4 p-4 bg-primary text-primary-foreground rounded-full shadow-lg"
                aria-label="Close filters">

                <Icon name="XMarkIcon" size={24} />
              </button>
            </div>

            <div className="flex-1">
              {currentView === 'list' ?
              <div className="space-y-4">
                  {displayedFacilities.map((facility) =>
                <div key={facility.id} className="relative">
                      {compareMode &&
                  <div className="absolute top-4 left-4 z-10">
                          <label className="flex items-center space-x-2 px-3 py-2 bg-card/90 backdrop-blur-sm rounded-lg shadow-md cursor-pointer">
                            <input
                        type="checkbox"
                        checked={selectedForComparison.includes(facility.id)}
                        onChange={() => handleFacilitySelect(facility.id)}
                        disabled={
                        !selectedForComparison.includes(facility.id) &&
                        selectedForComparison.length >= 4
                        }
                        className="w-4 h-4 text-primary border-border focus:ring-2 focus:ring-primary rounded" />

                            <span className="text-sm font-medium text-text-primary">Compare</span>
                          </label>
                        </div>
                  }
                      <FacilityCard
                    facility={facility}
                    onSave={handleSaveFacility}
                    isSaved={savedFacilities.includes(facility.id)} />

                    </div>
                )}
                </div> :

              <div className="bg-card rounded-lg shadow-card border border-border overflow-hidden">
                  <div className="w-full h-[600px]">
                    <iframe
                    width="100%"
                    height="100%"
                    loading="lazy"
                    title="Healthcare Facilities Map"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps?q=40.7589,-73.9851&z=13&output=embed" />

                  </div>
                </div>
              }

              {displayedFacilities.length === 0 &&
              <div className="bg-card rounded-lg shadow-card border border-border p-12 text-center">
                  <Icon name="MagnifyingGlassIcon" size={48} className="text-text-secondary mx-auto mb-4" />
                  <h3 className="font-heading font-bold text-xl text-text-primary mb-2">
                    No facilities found
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Try adjusting your filters or search criteria to find more results.
                  </p>
                  <button
                  onClick={() => setActiveFilters({})}
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-heading font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-sm">

                    Clear All Filters
                  </button>
                </div>
              }
            </div>
          </div>

          {compareMode && selectedForComparison.length > 0 &&
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
              <div className="bg-card rounded-lg shadow-modal border border-border p-4 flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Icon name="ScaleIcon" size={20} className="text-primary" />
                  <span className="font-heading font-semibold text-text-primary">
                    {selectedForComparison.length} selected
                  </span>
                </div>
                <button
                onClick={handleShowComparison}
                disabled={selectedForComparison.length < 2}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-heading font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">

                  Compare Now
                </button>
                <button
                onClick={() => setSelectedForComparison([])}
                className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
                aria-label="Clear selection">

                  <Icon name="XMarkIcon" size={20} className="text-text-secondary" />
                </button>
              </div>
            </div>
          }
        </div>
      </div>

      {showComparison &&
      <ComparisonModal
        facilities={selectedFacilities}
        onClose={handleCloseComparison}
        onRemove={handleRemoveFromComparison} />

      }
    </div>);

};

export default SearchResultsInteractive;