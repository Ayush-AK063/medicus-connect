'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SearchHeaderProps {
  onSearch: (query: string) => void;
  onLocationChange: (location: string) => void;
  initialQuery?: string;
  initialLocation?: string;
  resultCount: number;
}

const SearchHeader = ({
  onSearch,
  onLocationChange,
  initialQuery = '',
  initialLocation = '',
  resultCount,
}: SearchHeaderProps) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLocationChange(location);
  };

  const detectLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude}, ${position.coords.longitude}`);
          onLocationChange(`${position.coords.latitude}, ${position.coords.longitude}`);
        },
        (error) => {
          console.error('Error detecting location:', error);
        }
      );
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-card border border-border p-4 lg:p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-4 lg:space-y-0">
        <form onSubmit={handleSearchSubmit} className="flex-1">
          <div className="relative">
            <Icon
              name="MagnifyingGlassIcon"
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search facilities, specialties, doctors..."
              className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-lg font-medium text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
            />
          </div>
        </form>

        <form onSubmit={handleLocationSubmit} className="flex-1 lg:flex-none lg:w-80">
          <div className="relative">
            <Icon
              name="MapPinIcon"
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location or ZIP code"
              className="w-full pl-12 pr-12 py-3 bg-background border border-border rounded-lg font-medium text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
            />
            <button
              type="button"
              onClick={detectLocation}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 hover:bg-muted rounded-lg transition-colors duration-200"
              aria-label="Detect current location"
            >
              <Icon name="MapIcon" size={18} className="text-primary" />
            </button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="BuildingOffice2Icon" size={20} className="text-primary" />
          <span className="font-heading font-semibold text-text-primary">
            {resultCount.toLocaleString()} facilities found
          </span>
        </div>

        <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 rounded-full">
          <div className="w-2 h-2 bg-success rounded-full animate-breathing" />
          <span className="text-xs font-mono font-medium text-success">Live Results</span>
        </div>
      </div>
    </div>
  );
};

export default SearchHeader;