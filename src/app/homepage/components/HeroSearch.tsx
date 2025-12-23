'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface HeroSearchProps {
  onSearch: (query: string, location: string) => void;
}

export default function HeroSearch({ onSearch }: HeroSearchProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleLocationDetection = () => {
    if (!isHydrated) return;
    
    setIsDetectingLocation(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
          setIsDetectingLocation(false);
        },
        () => {
          setLocation('Location access denied');
          setIsDetectingLocation(false);
        }
      );
    } else {
      setLocation('Geolocation not supported');
      setIsDetectingLocation(false);
    }
  };

  const handleSearch = () => {
    if (!isHydrated) return;
    onSearch(searchQuery, location);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (!isHydrated) return;
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  if (!isHydrated) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-card rounded-2xl shadow-modal p-6 border border-border">
          <div className="space-y-4">
            <div className="relative">
              <div className="h-14 bg-muted rounded-lg animate-pulse" />
            </div>
            <div className="relative">
              <div className="h-14 bg-muted rounded-lg animate-pulse" />
            </div>
            <div className="h-14 bg-primary/20 rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-card rounded-2xl shadow-modal p-6 border border-border">
        <div className="space-y-4">
          <div className="relative">
            <Icon 
              name="MagnifyingGlassIcon" 
              size={20} 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              type="text"
              placeholder="Search for doctors, hospitals, clinics, or specialties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full h-14 pl-12 pr-4 rounded-lg border border-input bg-background text-foreground placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="relative">
            <Icon 
              name="MapPinIcon" 
              size={20} 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              type="text"
              placeholder="Enter your location or zip code"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full h-14 pl-12 pr-32 rounded-lg border border-input bg-background text-foreground placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200"
            />
            <button
              onClick={handleLocationDetection}
              disabled={isDetectingLocation}
              className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon 
                name={isDetectingLocation ? "ArrowPathIcon" : "MapPinIcon"} 
                size={16} 
                className={isDetectingLocation ? "animate-spin" : ""}
              />
              <span className="text-sm font-medium">Detect</span>
            </button>
          </div>

          <button
            onClick={handleSearch}
            className="w-full h-14 bg-primary text-primary-foreground rounded-lg font-heading font-semibold text-base hover:bg-primary/90 transition-all duration-200 shadow-card hover:shadow-lg flex items-center justify-center space-x-2"
          >
            <Icon name="MagnifyingGlassIcon" size={20} />
            <span>Search Healthcare Facilities</span>
          </button>
        </div>
      </div>
    </div>
  );
}