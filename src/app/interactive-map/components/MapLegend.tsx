'use client';

import Icon from '@/components/ui/AppIcon';

interface LegendItem {
  icon: string;
  label: string;
  color: string;
}

const MapLegend = () => {
  const legendItems: LegendItem[] = [
    { icon: 'BuildingOffice2Icon', label: 'Hospital', color: 'text-primary' },
    { icon: 'HomeModernIcon', label: 'Clinic', color: 'text-secondary' },
    { icon: 'ExclamationTriangleIcon', label: 'Emergency', color: 'text-accent' },
    { icon: 'HeartIcon', label: 'Specialty Center', color: 'text-teal-green' },
  ];

  const statusItems = [
    { color: 'bg-success', label: 'Open Now' },
    { color: 'bg-warning', label: 'Closing Soon' },
    { color: 'bg-error', label: 'Closed' },
  ];

  return (
    <div className="absolute bottom-4 left-4 z-10 bg-card shadow-lg rounded-lg p-4 max-w-xs">
      <h3 className="font-heading font-semibold text-text-primary mb-3 flex items-center gap-2">
        <Icon name="MapIcon" size={20} className="text-primary" />
        Map Legend
      </h3>

      <div className="space-y-3">
        <div>
          <h4 className="text-xs font-medium text-text-secondary mb-2">Facility Types</h4>
          <div className="grid grid-cols-2 gap-2">
            {legendItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <Icon name={item.icon as any} size={16} className={item.color} />
                <span className="text-xs text-text-primary">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <h4 className="text-xs font-medium text-text-secondary mb-2">Status Indicators</h4>
          <div className="space-y-2">
            {statusItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <span className="text-xs text-text-primary">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapLegend;