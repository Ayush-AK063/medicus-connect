import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Facility {
  id: number;
  name: string;
  type: string;
  address: string;
  distance: string;
  rating: number;
  reviewCount: number;
  image: string;
  alt: string;
  isOpen: boolean;
  phone: string;
  specialties: string[];
}

interface SavedFacilitiesProps {
  facilities: Facility[];
  onRemove: (id: number) => void;
  onViewDetails: (id: number) => void;
  onCall: (phone: string) => void;
}

const SavedFacilities = ({ facilities, onRemove, onViewDetails, onCall }: SavedFacilitiesProps) => {
  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Icon name="BookmarkIcon" size={24} className="text-secondary" variant="solid" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">Saved Facilities</h2>
              <p className="text-sm text-text-secondary mt-0.5">Your preferred healthcare providers</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
            {facilities.length} Saved
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {facilities.map((facility) => (
            <div
              key={facility.id}
              className="bg-muted rounded-lg border border-border hover:shadow-card transition-all duration-200"
            >
              <div className="relative h-48 overflow-hidden rounded-t-lg">
                <AppImage
                  src={facility.image}
                  alt={facility.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex items-center space-x-2">
                  <button
                    onClick={() => onRemove(facility.id)}
                    className="p-2 bg-card/90 backdrop-blur-sm rounded-lg hover:bg-error hover:text-error-foreground transition-colors duration-200"
                    aria-label="Remove from saved"
                  >
                    <Icon name="BookmarkIcon" size={20} variant="solid" />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      facility.isOpen
                        ? 'bg-success text-success-foreground'
                        : 'bg-error text-error-foreground'
                    }`}
                  >
                    {facility.isOpen ? 'Open Now' : 'Closed'}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-heading font-bold text-text-primary mb-1">
                      {facility.name}
                    </h3>
                    <p className="text-sm text-text-secondary">{facility.type}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="StarIcon" size={16} className="text-warning" variant="solid" />
                    <span className="text-sm font-medium text-text-primary">{facility.rating}</span>
                    <span className="text-sm text-text-secondary">({facility.reviewCount})</span>
                  </div>
                  <div className="flex items-center space-x-1 text-text-secondary">
                    <Icon name="MapPinIcon" size={16} />
                    <span className="text-sm">{facility.distance}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-text-secondary mb-3">
                  <Icon name="MapIcon" size={16} />
                  <p className="text-sm line-clamp-1">{facility.address}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {facility.specialties.slice(0, 3).map((specialty, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onCall(facility.phone)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200"
                  >
                    <Icon name="PhoneIcon" size={18} />
                    <span className="text-sm font-medium">Call</span>
                  </button>
                  <button
                    onClick={() => onViewDetails(facility.id)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors duration-200"
                  >
                    <Icon name="InformationCircleIcon" size={18} />
                    <span className="text-sm font-medium">Details</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SavedFacilities;