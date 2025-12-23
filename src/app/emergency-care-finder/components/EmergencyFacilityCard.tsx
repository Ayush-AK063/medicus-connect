'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface EmergencyFacility {
  id: number;
  name: string;
  type: string;
  distance: string;
  waitTime: string;
  status: 'open' | 'busy' | 'critical';
  address: string;
  phone: string;
  image: string;
  alt: string;
  services: string[];
  rating: number;
  reviewCount: number;
  isTraumaCenter: boolean;
  is24x7: boolean;
  lat: number;
  lng: number;
}

interface EmergencyFacilityCardProps {
  facility: EmergencyFacility;
  onCall: (phone: string) => void;
  onDirections: (lat: number, lng: number) => void;
}

const EmergencyFacilityCard = ({ facility, onCall, onDirections }: EmergencyFacilityCardProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-success text-success-foreground';
      case 'busy':
        return 'bg-warning text-warning-foreground';
      case 'critical':
        return 'bg-error text-error-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open':
        return 'Available';
      case 'busy':
        return 'Busy';
      case 'critical':
        return 'Critical Wait';
      default:
        return 'Unknown';
    }
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg shadow-card border border-border overflow-hidden hover:shadow-modal transition-shadow duration-300">
        <div className="relative h-48 overflow-hidden">
          <AppImage
            src={facility.image}
            alt={facility.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-heading font-semibold ${getStatusColor(facility.status)}`}>
              {getStatusText(facility.status)}
            </span>
            {facility.is24x7 && (
              <span className="px-3 py-1 rounded-full text-xs font-heading font-semibold bg-primary text-primary-foreground">
                24/7
              </span>
            )}
          </div>
          <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-sm font-heading font-bold text-text-primary">{facility.distance}</span>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="text-lg font-heading font-bold text-text-primary mb-1">{facility.name}</h3>
              <p className="text-sm text-text-secondary">{facility.type}</p>
            </div>
            {facility.isTraumaCenter && (
              <div className="ml-2 bg-error/10 p-2 rounded-lg">
                <Icon name="ShieldCheckIcon" size={20} className="text-error" variant="solid" />
              </div>
            )}
          </div>

          <div className="flex items-center space-x-1 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Icon
                  key={i}
                  name="StarIcon"
                  size={16}
                  variant={i < Math.floor(facility.rating) ? 'solid' : 'outline'}
                  className={i < Math.floor(facility.rating) ? 'text-warning' : 'text-border'}
                />
              ))}
            </div>
            <span className="text-sm text-text-secondary">({facility.reviewCount})</span>
          </div>

          <div className="bg-warning/10 border border-warning/20 rounded-lg p-3 mb-3">
            <div className="flex items-center space-x-2">
              <Icon name="ClockIcon" size={20} className="text-warning" />
              <div>
                <p className="text-xs text-text-secondary">Estimated Wait Time</p>
                <p className="text-lg font-heading font-bold text-warning">{facility.waitTime}</p>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-2 mb-3">
            <Icon name="MapPinIcon" size={18} className="text-text-secondary mt-0.5 shrink-0" />
            <p className="text-sm text-text-secondary">{facility.address}</p>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {facility.services.slice(0, 3).map((service, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-muted rounded text-xs font-medium text-text-secondary"
              >
                {service}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground py-3 rounded-lg font-heading font-semibold hover:bg-primary/90 transition-colors duration-200">
              <Icon name="PhoneIcon" size={20} variant="solid" />
              <span>Call Now</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-secondary text-secondary-foreground py-3 rounded-lg font-heading font-semibold hover:bg-secondary/90 transition-colors duration-200">
              <Icon name="MapIcon" size={20} variant="solid" />
              <span>Directions</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-card border border-border overflow-hidden hover:shadow-modal transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={facility.image}
          alt={facility.alt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-xs font-heading font-semibold animate-pulse-availability ${getStatusColor(facility.status)}`}>
            {getStatusText(facility.status)}
          </span>
          {facility.is24x7 && (
            <span className="px-3 py-1 rounded-full text-xs font-heading font-semibold bg-primary text-primary-foreground">
              24/7
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-heading font-bold text-text-primary">{facility.distance}</span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="text-lg font-heading font-bold text-text-primary mb-1">{facility.name}</h3>
            <p className="text-sm text-text-secondary">{facility.type}</p>
          </div>
          {facility.isTraumaCenter && (
            <div className="ml-2 bg-error/10 p-2 rounded-lg">
              <Icon name="ShieldCheckIcon" size={20} className="text-error" variant="solid" />
            </div>
          )}
        </div>

        <div className="flex items-center space-x-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Icon
                key={i}
                name="StarIcon"
                size={16}
                variant={i < Math.floor(facility.rating) ? 'solid' : 'outline'}
                className={i < Math.floor(facility.rating) ? 'text-warning' : 'text-border'}
              />
            ))}
          </div>
          <span className="text-sm text-text-secondary">({facility.reviewCount})</span>
        </div>

        <div className="bg-warning/10 border border-warning/20 rounded-lg p-3 mb-3">
          <div className="flex items-center space-x-2">
            <Icon name="ClockIcon" size={20} className="text-warning" />
            <div>
              <p className="text-xs text-text-secondary">Estimated Wait Time</p>
              <p className="text-lg font-heading font-bold text-warning">{facility.waitTime}</p>
            </div>
          </div>
        </div>

        <div className="flex items-start space-x-2 mb-3">
          <Icon name="MapPinIcon" size={18} className="text-text-secondary mt-0.5 shrink-0" />
          <p className="text-sm text-text-secondary">{facility.address}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {facility.services.slice(0, 3).map((service, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-muted rounded text-xs font-medium text-text-secondary"
            >
              {service}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onCall(facility.phone)}
            className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground py-3 rounded-lg font-heading font-semibold hover:bg-primary/90 transition-colors duration-200"
          >
            <Icon name="PhoneIcon" size={20} variant="solid" />
            <span>Call Now</span>
          </button>
          <button
            onClick={() => onDirections(facility.lat, facility.lng)}
            className="flex items-center justify-center space-x-2 bg-secondary text-secondary-foreground py-3 rounded-lg font-heading font-semibold hover:bg-secondary/90 transition-colors duration-200"
          >
            <Icon name="MapIcon" size={20} variant="solid" />
            <span>Directions</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmergencyFacilityCard;