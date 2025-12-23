'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Filter {
  id: number;
  label: string;
  icon: string;
  active: boolean;
}

export default function QuickFilters() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [filters, setFilters] = useState<Filter[]>([
    { id: 1, label: "Open Now", icon: "ClockIcon", active: false },
    { id: 2, label: "24/7 Available", icon: "BoltIcon", active: false },
    { id: 3, label: "Emergency Care", icon: "ExclamationTriangleIcon", active: false },
    { id: 4, label: "Accepts Insurance", icon: "ShieldCheckIcon", active: false },
    { id: 5, label: "Walk-in Welcome", icon: "UserGroupIcon", active: false }
  ]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const toggleFilter = (id: number) => {
    if (!isHydrated) return;
    setFilters(filters.map(filter => 
      filter.id === id ? { ...filter, active: !filter.active } : filter
    ));
  };

  if (!isHydrated) {
    return (
      <div className="flex flex-wrap gap-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-10 w-32 bg-muted rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => toggleFilter(filter.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
            filter.active
              ? 'bg-primary text-primary-foreground shadow-card'
              : 'bg-card text-text-primary border border-border hover:bg-muted'
          }`}
        >
          <Icon name={filter.icon as any} size={16} />
          <span>{filter.label}</span>
        </button>
      ))}
    </div>
  );
}