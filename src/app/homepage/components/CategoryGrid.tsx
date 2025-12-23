'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface Category {
  id: number;
  name: string;
  icon: string;
  count: number;
  color: string;
}

export default function CategoryGrid() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const categories: Category[] = [
    { id: 1, name: "Primary Care", icon: "UserIcon", count: 342, color: "bg-primary" },
    { id: 2, name: "Urgent Care", icon: "ClockIcon", count: 89, color: "bg-accent" },
    { id: 3, name: "Pediatrics", icon: "HeartIcon", count: 156, color: "bg-secondary" },
    { id: 4, name: "Cardiology", icon: "HeartIcon", count: 78, color: "bg-error" },
    { id: 5, name: "Orthopedics", icon: "WrenchScrewdriverIcon", count: 124, color: "bg-warning" },
    { id: 6, name: "Dermatology", icon: "SparklesIcon", count: 93, color: "bg-success" },
    { id: 7, name: "Mental Health", icon: "BoltIcon", count: 67, color: "bg-primary" },
    { id: 8, name: "Dental Care", icon: "FaceSmileIcon", count: 201, color: "bg-secondary" }
  ];

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-muted rounded-lg w-64 animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">Browse by Specialty</h2>
        <Link 
          href="/search-results"
          className="text-primary hover:text-primary/80 font-medium text-sm flex items-center space-x-1 transition-colors duration-200"
        >
          <span>View All</span>
          <Icon name="ChevronRightIcon" size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            href="/search-results"
            className="bg-card rounded-xl p-6 border border-border hover:shadow-card transition-all duration-200 group"
          >
            <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
              <Icon name={category.icon as any} size={24} className="text-white" />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-1">{category.name}</h3>
            <p className="text-sm text-text-secondary">{category.count} facilities</p>
          </Link>
        ))}
      </div>
    </div>
  );
}