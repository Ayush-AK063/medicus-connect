'use client';

import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Facility {
  id: number;
  name: string;
  type: string;
  address: string;
  distance: string;
  status: 'open' | 'closing-soon' | 'closed';
  rating: number;
  reviewCount: number;
  image: string;
  alt: string;
  phone: string;
  emergency: boolean;
  waitTime?: string;
}

interface FacilityMarkerCardProps {
  facility: Facility;
  onClose: () => void;
  onGetDirections: (facility: Facility) => void;
  onCall: (phone: string) => void;
}

const FacilityMarkerCard = ({
  facility,
  onClose,
  onGetDirections,
  onCall,
}: FacilityMarkerCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'text-success';
      case 'closing-soon':
        return 'text-warning';
      case 'closed':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open':
        return 'Open Now';
      case 'closing-soon':
        return 'Closing Soon';
      case 'closed':
        return 'Closed';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 w-[calc(100%-2rem)] max-w-md animate-in slide-in-from-bottom">
      <div className="bg-card shadow-2xl rounded-lg overflow-hidden">
        <div className="relative h-32 overflow-hidden">
          <AppImage
            src={facility.image}
            alt={facility.alt}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-2 right-2 bg-card/90 backdrop-blur-sm rounded-full p-2 hover:bg-card transition-colors duration-200"
            aria-label="Close facility card"
          >
            <Icon name="XMarkIcon" size={20} className="text-text-primary" />
          </button>
          {facility.emergency && (
            <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
              <Icon name="ExclamationTriangleIcon" size={14} />
              Emergency
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="font-heading font-semibold text-text-primary text-lg mb-1">
                {facility.name}
              </h3>
              <p className="text-sm text-text-secondary">{facility.type}</p>
            </div>
            <div className={`flex items-center gap-1 ${getStatusColor(facility.status)}`}>
              <div className="w-2 h-2 rounded-full bg-current animate-breathing" />
              <span className="text-xs font-medium">{getStatusText(facility.status)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              <Icon name="StarIcon" size={16} className="text-warning" variant="solid" />
              <span className="text-sm font-medium text-text-primary">{facility.rating}</span>
              <span className="text-xs text-text-secondary">({facility.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-text-secondary">
              <Icon name="MapPinIcon" size={16} />
              <span className="text-sm">{facility.distance}</span>
            </div>
          </div>

          {facility.waitTime && (
            <div className="bg-muted rounded-lg p-2 mb-3 flex items-center gap-2">
              <Icon name="ClockIcon" size={16} className="text-primary" />
              <span className="text-sm text-text-primary">
                Est. Wait Time: <span className="font-medium">{facility.waitTime}</span>
              </span>
            </div>
          )}

          <p className="text-sm text-text-secondary mb-4 flex items-start gap-2">
            <Icon name="MapPinIcon" size={16} className="mt-0.5 shrink-0" />
            <span>{facility.address}</span>
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => onGetDirections(facility)}
              className="flex-1 bg-primary text-primary-foreground px-4 py-3 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <Icon name="MapIcon" size={18} />
              Directions
            </button>
            <button
              onClick={() => onCall(facility.phone)}
              className="flex-1 bg-secondary text-secondary-foreground px-4 py-3 rounded-lg font-medium text-sm hover:bg-secondary/90 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <Icon name="PhoneIcon" size={18} />
              Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityMarkerCard;