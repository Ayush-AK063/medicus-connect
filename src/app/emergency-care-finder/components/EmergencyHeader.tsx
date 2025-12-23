'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface EmergencyHeaderProps {
  onLocationDetect: () => void;
  isDetectingLocation: boolean;
}

const EmergencyHeader = ({ onLocationDetect, isDetectingLocation }: EmergencyHeaderProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-error text-error-foreground py-4 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-error-foreground/20 rounded-full flex items-center justify-center">
                <Icon name="ExclamationTriangleIcon" size={24} className="text-error-foreground" variant="solid" />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-heading font-bold">Emergency Care Finder</h1>
                <p className="text-sm opacity-90">Find immediate medical assistance near you</p>
              </div>
            </div>
            <button className="flex items-center space-x-2 bg-error-foreground text-error px-4 py-2 rounded-lg font-heading font-semibold text-sm hover:bg-error-foreground/90 transition-colors duration-200">
              <Icon name="MapPinIcon" size={20} variant="solid" />
              <span className="hidden sm:inline">Detect Location</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-error text-error-foreground py-4 px-4 lg:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-error-foreground/20 rounded-full flex items-center justify-center animate-breathing">
              <Icon name="ExclamationTriangleIcon" size={24} className="text-error-foreground" variant="solid" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-heading font-bold">Emergency Care Finder</h1>
              <p className="text-sm opacity-90">Find immediate medical assistance near you</p>
            </div>
          </div>
          <button
            onClick={onLocationDetect}
            disabled={isDetectingLocation}
            className="flex items-center space-x-2 bg-error-foreground text-error px-4 py-2 rounded-lg font-heading font-semibold text-sm hover:bg-error-foreground/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon name={isDetectingLocation ? "ArrowPathIcon" : "MapPinIcon"} size={20} variant="solid" className={isDetectingLocation ? "animate-spin" : ""} />
            <span className="hidden sm:inline">{isDetectingLocation ? "Detecting..." : "Detect Location"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmergencyHeader;