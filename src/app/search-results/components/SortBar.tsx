'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SortBarProps {
  onSortChange: (sortBy: string) => void;
  onViewChange: (view: 'list' | 'map') => void;
  currentView: 'list' | 'map';
  onCompareToggle: () => void;
  compareMode: boolean;
  selectedCount: number;
}

const SortBar = ({
  onSortChange,
  onViewChange,
  currentView,
  onCompareToggle,
  compareMode,
  selectedCount,
}: SortBarProps) => {
  const [sortBy, setSortBy] = useState('relevance');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant', icon: 'SparklesIcon' },
    { value: 'distance', label: 'Nearest First', icon: 'MapPinIcon' },
    { value: 'rating', label: 'Highest Rated', icon: 'StarIcon' },
    { value: 'availability', label: 'Available Now', icon: 'ClockIcon' },
    { value: 'wait-time', label: 'Shortest Wait', icon: 'ClockIcon' },
  ];

  const handleSortChange = (value: string) => {
    setSortBy(value);
    onSortChange(value);
    setIsDropdownOpen(false);
  };

  const currentSortOption = sortOptions.find((opt) => opt.value === sortBy);

  return (
    <div className="bg-card rounded-lg shadow-card border border-border p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 px-4 py-2 bg-background border border-border rounded-lg hover:bg-muted transition-colors duration-200"
            >
              <Icon name={currentSortOption?.icon as any} size={18} className="text-primary" />
              <span className="font-heading font-medium text-sm text-text-primary">
                Sort: {currentSortOption?.label}
              </span>
              <Icon
                name="ChevronDownIcon"
                size={16}
                className={`text-text-secondary transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-popover rounded-lg shadow-modal border border-border z-10">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    className={`flex items-center space-x-3 w-full px-4 py-3 hover:bg-muted transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                      sortBy === option.value ? 'bg-muted text-primary' : 'text-text-primary'
                    }`}
                  >
                    <Icon name={option.icon as any} size={18} />
                    <span className="font-medium text-sm">{option.label}</span>
                    {sortBy === option.value && (
                      <Icon name="CheckIcon" size={16} className="ml-auto text-primary" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={onCompareToggle}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-heading font-medium text-sm transition-all duration-200 ${
              compareMode
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-background border border-border text-text-primary hover:bg-muted'
            }`}
          >
            <Icon name="ScaleIcon" size={18} />
            <span>Compare</span>
            {selectedCount > 0 && (
              <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs font-mono rounded-full">
                {selectedCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-text-secondary mr-2">View:</span>
          <button
            onClick={() => onViewChange('list')}
            className={`p-2 rounded-lg transition-all duration-200 ${
              currentView === 'list' ?'bg-primary text-primary-foreground shadow-sm' :'bg-background border border-border text-text-secondary hover:bg-muted hover:text-primary'
            }`}
            aria-label="List view"
          >
            <Icon name="ListBulletIcon" size={20} />
          </button>
          <button
            onClick={() => onViewChange('map')}
            className={`p-2 rounded-lg transition-all duration-200 ${
              currentView === 'map' ?'bg-primary text-primary-foreground shadow-sm' :'bg-background border border-border text-text-secondary hover:bg-muted hover:text-primary'
            }`}
            aria-label="Map view"
          >
            <Icon name="MapIcon" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SortBar;