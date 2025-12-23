'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Facility {
  id: string;
  name: string;
  type: string;
  specialty: string[];
  image: string;
  alt: string;
  rating: number;
  reviewCount: number;
  distance: string;
  address: string;
  phone: string;
  status: 'open' | 'closed' | 'emergency';
  waitTime?: string;
  insurance: string[];
  verified: boolean;
  emergency24x7: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

interface FacilityCardProps {
  facility: Facility;
  onSave: (id: string) => void;
  isSaved: boolean;
}

const FacilityCard = ({ facility, onSave, isSaved }: FacilityCardProps) => {
  const [imageError, setImageError] = useState(false);

  const getStatusConfig = () => {
    switch (facility.status) {
      case 'open':
        return {
          color: 'bg-success',
          text: 'Open Now',
          textColor: 'text-success',
        };
      case 'emergency':
        return {
          color: 'bg-accent',
          text: 'Emergency 24/7',
          textColor: 'text-accent',
        };
      default:
        return {
          color: 'bg-error',
          text: 'Closed',
          textColor: 'text-error',
        };
    }
  };

  const statusConfig = getStatusConfig();

  const handleCall = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = `tel:${facility.phone}`;
  };

  const handleDirections = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${facility.coordinates.lat},${facility.coordinates.lng}`,
      '_blank'
    );
  };

  return (
    <article className="bg-card rounded-lg shadow-card border border-border hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="flex flex-col lg:flex-row">
        <div className="relative w-full lg:w-64 h-48 lg:h-auto overflow-hidden shrink-0">
          <AppImage
            src={facility.image}
            alt={facility.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <button
            onClick={() => onSave(facility.id)}
            className="absolute top-3 right-3 p-2 bg-card/90 backdrop-blur-sm rounded-full shadow-md hover:bg-card transition-colors duration-200"
            aria-label={isSaved ? 'Remove from saved' : 'Save facility'}
          >
            <Icon
              name="HeartIcon"
              size={20}
              variant={isSaved ? 'solid' : 'outline'}
              className={isSaved ? 'text-accent' : 'text-text-secondary'}
            />
          </button>

          {facility.verified && (
            <div className="absolute top-3 left-3 flex items-center space-x-1 px-2 py-1 bg-primary/90 backdrop-blur-sm rounded-full">
              <Icon name="CheckBadgeIcon" size={16} variant="solid" className="text-primary-foreground" />
              <span className="text-xs font-mono font-medium text-primary-foreground">Verified</span>
            </div>
          )}

          <div className="absolute bottom-3 left-3 flex items-center space-x-1 px-2 py-1 bg-card/90 backdrop-blur-sm rounded-full">
            <div className={`w-2 h-2 rounded-full ${statusConfig.color} animate-breathing`} />
            <span className={`text-xs font-mono font-medium ${statusConfig.textColor}`}>
              {statusConfig.text}
            </span>
          </div>
        </div>

        <div className="flex-1 p-4 lg:p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <Link href={`/facility/${facility.id}`} className="group/link">
                <h3 className="font-heading font-bold text-xl text-text-primary group-hover/link:text-primary transition-colors duration-200 mb-1">
                  {facility.name}
                </h3>
              </Link>
              <p className="text-sm text-text-secondary mb-2">{facility.type}</p>

              <div className="flex items-center space-x-4 mb-3">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, index) => (
                    <Icon
                      key={index}
                      name="StarIcon"
                      size={16}
                      variant={index < Math.floor(facility.rating) ? 'solid' : 'outline'}
                      className={index < Math.floor(facility.rating) ? 'text-warning' : 'text-border'}
                    />
                  ))}
                  <span className="text-sm font-medium text-text-primary ml-1">{facility.rating}</span>
                </div>
                <span className="text-sm text-text-secondary">({facility.reviewCount} reviews)</span>
              </div>
            </div>

            <div className="flex items-center space-x-1 px-2 py-1 bg-muted rounded-full ml-4">
              <Icon name="MapPinIcon" size={14} className="text-primary" />
              <span className="text-xs font-mono font-medium text-text-primary">{facility.distance}</span>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-start space-x-2">
              <Icon name="MapPinIcon" size={18} className="text-text-secondary shrink-0 mt-0.5" />
              <p className="text-sm text-text-primary">{facility.address}</p>
            </div>

            <div className="flex items-center space-x-2">
              <Icon name="PhoneIcon" size={18} className="text-text-secondary" />
              <a
                href={`tel:${facility.phone}`}
                className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-200"
              >
                {facility.phone}
              </a>
            </div>

            {facility.waitTime && (
              <div className="flex items-center space-x-2">
                <Icon name="ClockIcon" size={18} className="text-text-secondary" />
                <span className="text-sm text-text-primary">
                  Wait Time: <span className="font-medium text-primary">{facility.waitTime}</span>
                </span>
              </div>
            )}
          </div>

          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {facility.specialty.slice(0, 3).map((spec, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full"
                >
                  {spec}
                </span>
              ))}
              {facility.specialty.length > 3 && (
                <span className="px-3 py-1 bg-muted text-text-secondary text-xs font-medium rounded-full">
                  +{facility.specialty.length - 3} more
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleCall}
              className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-heading font-medium text-sm hover:bg-primary/90 transition-colors duration-200 shadow-sm"
            >
              <Icon name="PhoneIcon" size={18} />
              <span>Call Now</span>
            </button>

            <button
              onClick={handleDirections}
              className="flex items-center space-x-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-heading font-medium text-sm hover:bg-secondary/90 transition-colors duration-200 shadow-sm"
            >
              <Icon name="MapIcon" size={18} />
              <span>Directions</span>
            </button>

            <Link
              href={`/facility/${facility.id}`}
              className="flex items-center space-x-2 px-4 py-2 bg-muted text-text-primary rounded-lg font-heading font-medium text-sm hover:bg-muted/80 transition-colors duration-200"
            >
              <Icon name="InformationCircleIcon" size={18} />
              <span>Details</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default FacilityCard;