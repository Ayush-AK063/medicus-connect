'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface FilterSection {
  title: string;
  options: FilterOption[];
  type: 'checkbox' | 'radio';
}

interface FilterSidebarProps {
  onFilterChange: (filters: Record<string, string[]>) => void;
  activeFilters: Record<string, string[]>;
}

const FilterSidebar = ({ onFilterChange, activeFilters }: FilterSidebarProps) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    availability: true,
    specialty: true,
    insurance: false,
    rating: false,
    distance: false,
  });

  const filterSections: Record<string, FilterSection> = {
    availability: {
      title: 'Availability',
      type: 'checkbox',
      options: [
        { id: 'open-now', label: 'Open Now', count: 847 },
        { id: '24-7', label: '24/7 Service', count: 234 },
        { id: 'emergency', label: 'Emergency Care', count: 156 },
        { id: 'walk-in', label: 'Walk-in Available', count: 523 },
      ],
    },
    specialty: {
      title: 'Specialty',
      type: 'checkbox',
      options: [
        { id: 'general', label: 'General Medicine', count: 612 },
        { id: 'pediatrics', label: 'Pediatrics', count: 389 },
        { id: 'cardiology', label: 'Cardiology', count: 267 },
        { id: 'orthopedics', label: 'Orthopedics', count: 198 },
        { id: 'dermatology', label: 'Dermatology', count: 145 },
        { id: 'neurology', label: 'Neurology', count: 134 },
      ],
    },
    insurance: {
      title: 'Insurance Accepted',
      type: 'checkbox',
      options: [
        { id: 'blue-cross', label: 'Blue Cross Blue Shield', count: 892 },
        { id: 'aetna', label: 'Aetna', count: 756 },
        { id: 'united', label: 'UnitedHealthcare', count: 823 },
        { id: 'cigna', label: 'Cigna', count: 634 },
        { id: 'medicare', label: 'Medicare', count: 1047 },
        { id: 'medicaid', label: 'Medicaid', count: 789 },
      ],
    },
    rating: {
      title: 'Rating',
      type: 'checkbox',
      options: [
        { id: '4-plus', label: '4+ Stars', count: 456 },
        { id: '3-plus', label: '3+ Stars', count: 892 },
        { id: '2-plus', label: '2+ Stars', count: 1134 },
      ],
    },
    distance: {
      title: 'Distance',
      type: 'radio',
      options: [
        { id: '5-miles', label: 'Within 5 miles', count: 234 },
        { id: '10-miles', label: 'Within 10 miles', count: 567 },
        { id: '25-miles', label: 'Within 25 miles', count: 892 },
        { id: '50-miles', label: 'Within 50 miles', count: 1247 },
      ],
    },
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFilterToggle = (section: string, optionId: string, type: 'checkbox' | 'radio') => {
    const currentFilters = { ...activeFilters };

    if (type === 'radio') {
      currentFilters[section] = [optionId];
    } else {
      if (!currentFilters[section]) {
        currentFilters[section] = [];
      }

      const index = currentFilters[section].indexOf(optionId);
      if (index > -1) {
        currentFilters[section] = currentFilters[section].filter((id) => id !== optionId);
      } else {
        currentFilters[section] = [...currentFilters[section], optionId];
      }
    }

    onFilterChange(currentFilters);
  };

  const clearAllFilters = () => {
    onFilterChange({});
  };

  const getActiveFilterCount = () => {
    return Object.values(activeFilters).reduce((sum, filters) => sum + filters.length, 0);
  };

  return (
    <aside className="w-full lg:w-80 bg-card rounded-lg shadow-card border border-border overflow-hidden">
      <div className="sticky top-20">
        <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
          <div className="flex items-center space-x-2">
            <Icon name="AdjustmentsHorizontalIcon" size={20} className="text-primary" />
            <h2 className="font-heading font-semibold text-lg text-text-primary">Filters</h2>
            {getActiveFilterCount() > 0 && (
              <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-mono font-medium rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
          </div>
          {getActiveFilterCount() > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-sm font-medium text-accent hover:text-accent/80 transition-colors duration-200"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
          {Object.entries(filterSections).map(([key, section]) => (
            <div key={key} className="border-b border-border last:border-b-0">
              <button
                onClick={() => toggleSection(key)}
                className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors duration-200"
              >
                <span className="font-heading font-medium text-text-primary">{section.title}</span>
                <Icon
                  name="ChevronDownIcon"
                  size={20}
                  className={`text-text-secondary transition-transform duration-200 ${
                    expandedSections[key] ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedSections[key] && (
                <div className="px-4 pb-4 space-y-2">
                  {section.options.map((option) => {
                    const isActive = activeFilters[key]?.includes(option.id) || false;

                    return (
                      <label
                        key={option.id}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors duration-200 group"
                      >
                        <div className="flex items-center space-x-3 flex-1">
                          <div className="relative">
                            <input
                              type={section.type}
                              name={section.type === 'radio' ? key : undefined}
                              checked={isActive}
                              onChange={() => handleFilterToggle(key, option.id, section.type)}
                              className="w-4 h-4 text-primary border-border focus:ring-2 focus:ring-primary focus:ring-offset-0 rounded cursor-pointer"
                            />
                          </div>
                          <span
                            className={`text-sm font-medium transition-colors duration-200 ${
                              isActive ? 'text-primary' : 'text-text-primary group-hover:text-primary'
                            }`}
                          >
                            {option.label}
                          </span>
                        </div>
                        {option.count !== undefined && (
                          <span className="text-xs font-mono text-text-secondary ml-2">
                            {option.count}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;