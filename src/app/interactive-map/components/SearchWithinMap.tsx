'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SearchWithinMapProps {
  onSearch: (query: string, filters: SearchFilters) => void;
}

interface SearchFilters {
  facilityType: string;
  openNow: boolean;
  emergency: boolean;
  acceptingPatients: boolean;
}

const SearchWithinMap = ({ onSearch }: SearchWithinMapProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    facilityType: 'all',
    openNow: false,
    emergency: false,
    acceptingPatients: false,
  });

  const handleSearch = () => {
    onSearch(searchQuery, filters);
  };

  const facilityTypes = [
    { value: 'all', label: 'All Facilities' },
    { value: 'hospital', label: 'Hospitals' },
    { value: 'clinic', label: 'Clinics' },
    { value: 'emergency', label: 'Emergency Centers' },
    { value: 'specialty', label: 'Specialty Centers' },
  ];

  return (
    <div className="absolute top-4 left-4 z-10 w-full max-w-md">
      <div className="bg-card shadow-lg rounded-lg overflow-hidden">
        <div className="flex items-center gap-2 p-3">
          <Icon name="MagnifyingGlassIcon" size={20} className="text-text-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search facilities in this area..."
            className="flex-1 bg-transparent outline-none text-text-primary placeholder:text-text-secondary"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              showFilters ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
            }`}
            aria-label="Toggle filters"
          >
            <Icon name="FunnelIcon" size={20} />
          </button>
          <button
            onClick={handleSearch}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors duration-200"
          >
            Search
          </button>
        </div>

        {showFilters && (
          <div className="border-t border-border p-4 space-y-3 animate-in slide-in-from-top">
            <div>
              <label className="text-sm font-medium text-text-secondary mb-2 block">
                Facility Type
              </label>
              <select
                value={filters.facilityType}
                onChange={(e) => setFilters({ ...filters, facilityType: e.target.value })}
                className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:ring-2 focus:ring-primary"
              >
                {facilityTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.openNow}
                  onChange={(e) => setFilters({ ...filters, openNow: e.target.checked })}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                />
                <span className="text-sm text-text-primary">Open Now</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.emergency}
                  onChange={(e) => setFilters({ ...filters, emergency: e.target.checked })}
                  className="w-4 h-4 rounded border-border text-accent focus:ring-accent"
                />
                <span className="text-sm text-text-primary">Emergency Services</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.acceptingPatients}
                  onChange={(e) =>
                    setFilters({ ...filters, acceptingPatients: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-border text-secondary focus:ring-secondary"
                />
                <span className="text-sm text-text-primary">Accepting New Patients</span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchWithinMap;