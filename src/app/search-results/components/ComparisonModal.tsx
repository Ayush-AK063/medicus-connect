'use client';

import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Facility {
  id: string;
  name: string;
  type: string;
  image: string;
  alt: string;
  rating: number;
  reviewCount: number;
  distance: string;
  phone: string;
  status: 'open' | 'closed' | 'emergency';
  waitTime?: string;
  specialty: string[];
  insurance: string[];
  verified: boolean;
}

interface ComparisonModalProps {
  facilities: Facility[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

const ComparisonModal = ({ facilities, onClose, onRemove }: ComparisonModalProps) => {
  if (facilities.length === 0) return null;

  const comparisonAttributes = [
    { key: 'rating', label: 'Rating', icon: 'StarIcon' },
    { key: 'distance', label: 'Distance', icon: 'MapPinIcon' },
    { key: 'status', label: 'Status', icon: 'ClockIcon' },
    { key: 'waitTime', label: 'Wait Time', icon: 'ClockIcon' },
    { key: 'verified', label: 'Verification', icon: 'CheckBadgeIcon' },
    { key: 'specialty', label: 'Specialties', icon: 'AcademicCapIcon' },
    { key: 'insurance', label: 'Insurance', icon: 'ShieldCheckIcon' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-text-primary/50 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-modal border border-border w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="ScaleIcon" size={24} className="text-primary" />
            <h2 className="font-heading font-bold text-2xl text-text-primary">Compare Facilities</h2>
            <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-mono font-medium rounded-full">
              {facilities.length} selected
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
            aria-label="Close comparison"
          >
            <Icon name="XMarkIcon" size={24} className="text-text-secondary" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30 sticky top-0">
              <tr>
                <th className="p-4 text-left font-heading font-semibold text-text-primary border-r border-border">
                  Attribute
                </th>
                {facilities.map((facility) => (
                  <th key={facility.id} className="p-4 border-r border-border last:border-r-0">
                    <div className="flex flex-col items-center space-y-3">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden">
                        <AppImage
                          src={facility.image}
                          alt={facility.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-center">
                        <p className="font-heading font-semibold text-sm text-text-primary line-clamp-2">
                          {facility.name}
                        </p>
                        <p className="text-xs text-text-secondary mt-1">{facility.type}</p>
                      </div>
                      <button
                        onClick={() => onRemove(facility.id)}
                        className="px-3 py-1 bg-error/10 text-error text-xs font-medium rounded-lg hover:bg-error/20 transition-colors duration-200"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonAttributes.map((attr, index) => (
                <tr key={attr.key} className={index % 2 === 0 ? 'bg-background' : 'bg-card'}>
                  <td className="p-4 border-r border-border">
                    <div className="flex items-center space-x-2">
                      <Icon name={attr.icon as any} size={18} className="text-primary" />
                      <span className="font-heading font-medium text-text-primary">{attr.label}</span>
                    </div>
                  </td>
                  {facilities.map((facility) => (
                    <td key={facility.id} className="p-4 text-center border-r border-border last:border-r-0">
                      {attr.key === 'rating' && (
                        <div className="flex flex-col items-center space-y-1">
                          <div className="flex items-center space-x-1">
                            <Icon name="StarIcon" size={16} variant="solid" className="text-warning" />
                            <span className="font-heading font-semibold text-text-primary">
                              {facility.rating}
                            </span>
                          </div>
                          <span className="text-xs text-text-secondary">
                            ({facility.reviewCount} reviews)
                          </span>
                        </div>
                      )}
                      {attr.key === 'distance' && (
                        <span className="font-mono text-sm text-text-primary">{facility.distance}</span>
                      )}
                      {attr.key === 'status' && (
                        <span
                          className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-mono font-medium ${
                            facility.status === 'open' ?'bg-success/10 text-success'
                              : facility.status === 'emergency' ?'bg-accent/10 text-accent' :'bg-error/10 text-error'
                          }`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${
                              facility.status === 'open' ?'bg-success'
                                : facility.status === 'emergency' ?'bg-accent' :'bg-error'
                            }`}
                          />
                          <span>
                            {facility.status === 'open' ?'Open'
                              : facility.status === 'emergency' ?'Emergency' :'Closed'}
                          </span>
                        </span>
                      )}
                      {attr.key === 'waitTime' && (
                        <span className="font-mono text-sm text-text-primary">
                          {facility.waitTime || 'N/A'}
                        </span>
                      )}
                      {attr.key === 'verified' && (
                        <div className="flex justify-center">
                          {facility.verified ? (
                            <Icon name="CheckBadgeIcon" size={24} variant="solid" className="text-primary" />
                          ) : (
                            <Icon name="XMarkIcon" size={24} className="text-text-secondary" />
                          )}
                        </div>
                      )}
                      {attr.key === 'specialty' && (
                        <div className="flex flex-wrap gap-1 justify-center">
                          {facility.specialty.slice(0, 2).map((spec, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-secondary/10 text-secondary text-xs rounded-full"
                            >
                              {spec}
                            </span>
                          ))}
                          {facility.specialty.length > 2 && (
                            <span className="px-2 py-0.5 bg-muted text-text-secondary text-xs rounded-full">
                              +{facility.specialty.length - 2}
                            </span>
                          )}
                        </div>
                      )}
                      {attr.key === 'insurance' && (
                        <div className="flex flex-wrap gap-1 justify-center">
                          {facility.insurance.slice(0, 2).map((ins, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full"
                            >
                              {ins}
                            </span>
                          ))}
                          {facility.insurance.length > 2 && (
                            <span className="px-2 py-0.5 bg-muted text-text-secondary text-xs rounded-full">
                              +{facility.insurance.length - 2}
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-border bg-muted/30">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-heading font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-sm"
            >
              Close Comparison
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;