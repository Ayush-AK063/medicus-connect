'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Filter {
  id: string;
  label: string;
  icon: string;
  active: boolean;
}

interface EmergencyFiltersProps {
  onFilterChange: (filters: Filter[]) => void;
}

const EmergencyFilters = ({ onFilterChange }: EmergencyFiltersProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [filters, setFilters] = useState<Filter[]>([
    { id: 'open-now', label: 'Open Now', icon: 'ClockIcon', active: true },
    { id: '24-7', label: '24/7 Available', icon: 'CheckBadgeIcon', active: false },
    { id: 'emergency', label: 'Emergency Room', icon: 'ExclamationTriangleIcon', active: true },
    { id: 'urgent-care', label: 'Urgent Care', icon: 'HeartIcon', active: false },
    { id: 'trauma-center', label: 'Trauma Center', icon: 'ShieldCheckIcon', active: false },
  ]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const toggleFilter = (filterId: string) => {
    const updatedFilters = filters.map(filter =>
      filter.id === filterId ? { ...filter, active: !filter.active } : filter
    );
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  if (!isHydrated) {
    return (
      <div className="bg-card border-b border-border py-4 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map((filter) => (
              <div
                key={filter.id}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full font-heading font-medium text-sm whitespace-nowrap transition-all duration-200 ${
                  filter.active
                    ? 'bg-error text-error-foreground shadow-card'
                    : 'bg-muted text-text-secondary'
                }`}
              >
                <Icon name={filter.icon as any} size={18} variant={filter.active ? 'solid' : 'outline'} />
                <span>{filter.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border-b border-border py-4 px-4 lg:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => toggleFilter(filter.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full font-heading font-medium text-sm whitespace-nowrap transition-all duration-200 ${
                filter.active
                  ? 'bg-error text-error-foreground shadow-card'
                  : 'bg-muted text-text-secondary hover:bg-muted/80'
              }`}
            >
              <Icon name={filter.icon as any} size={18} variant={filter.active ? 'solid' : 'outline'} />
              <span>{filter.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmergencyFilters;