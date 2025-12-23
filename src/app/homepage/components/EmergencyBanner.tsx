'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface EmergencyFacility {
  id: number;
  name: string;
  waitTime: string;
  distance: string;
  status: 'low' | 'moderate' | 'high';
}

export default function EmergencyBanner() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const emergencyFacilities: EmergencyFacility[] = [
    { id: 1, name: "City General Hospital ER", waitTime: "15 min", distance: "2.3 mi", status: "low" },
    { id: 2, name: "Memorial Medical Center", waitTime: "32 min", distance: "3.7 mi", status: "moderate" },
    { id: 3, name: "St. Mary's Emergency Care", waitTime: "45 min", distance: "5.1 mi", status: "high" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'low': return 'bg-success text-success-foreground';
      case 'moderate': return 'bg-warning text-warning-foreground';
      case 'high': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  if (!isHydrated) {
    return (
      <div className="bg-accent/10 border-2 border-accent rounded-2xl p-6">
        <div className="h-8 bg-accent/20 rounded-lg w-64 mb-4 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-accent/20 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-accent/10 border-2 border-accent rounded-2xl p-6 shadow-emergency">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <Icon name="ExclamationTriangleIcon" size={24} className="text-accent-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-heading font-bold text-foreground">Emergency Care</h3>
            <p className="text-sm text-text-secondary">Real-time wait times at nearby facilities</p>
          </div>
        </div>
        <Link 
          href="/emergency-care-finder"
          className="hidden md:flex items-center space-x-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors duration-200 font-medium"
        >
          <span>View All</span>
          <Icon name="ChevronRightIcon" size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {emergencyFacilities.map((facility) => (
          <div 
            key={facility.id}
            className="bg-card rounded-lg p-4 border border-border hover:shadow-card transition-shadow duration-200"
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-heading font-semibold text-foreground text-sm flex-1">{facility.name}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-mono font-medium ${getStatusColor(facility.status)}`}>
                {facility.waitTime}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm text-text-secondary">
              <div className="flex items-center space-x-1">
                <Icon name="MapPinIcon" size={14} />
                <span>{facility.distance}</span>
              </div>
              <button className="text-primary hover:text-primary/80 font-medium transition-colors duration-200">
                Directions
              </button>
            </div>
          </div>
        ))}
      </div>

      <Link 
        href="/emergency-care-finder"
        className="md:hidden mt-4 w-full flex items-center justify-center space-x-2 px-4 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors duration-200 font-medium"
      >
        <span>View All Emergency Facilities</span>
        <Icon name="ChevronRightIcon" size={16} />
      </Link>
    </div>
  );
}