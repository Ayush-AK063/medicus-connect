'use client';

import Icon from '@/components/ui/AppIcon';

interface Route {
  mode: 'driving' | 'walking' | 'transit' | 'bicycling';
  duration: string;
  distance: string;
  traffic: 'light' | 'moderate' | 'heavy';
  icon: string;
}

interface RouteComparisonProps {
  routes: Route[];
  selectedMode: string;
  onSelectMode: (mode: string) => void;
  onClose: () => void;
}

const RouteComparison = ({
  routes,
  selectedMode,
  onSelectMode,
  onClose,
}: RouteComparisonProps) => {
  const getTrafficColor = (traffic: string) => {
    switch (traffic) {
      case 'light':
        return 'text-success';
      case 'moderate':
        return 'text-warning';
      case 'heavy':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className="absolute bottom-4 right-4 z-10 w-80 bg-card shadow-lg rounded-lg overflow-hidden animate-in slide-in-from-right">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-heading font-semibold text-text-primary">Route Options</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-muted rounded-lg transition-colors duration-200"
          aria-label="Close route comparison"
        >
          <Icon name="XMarkIcon" size={20} className="text-text-secondary" />
        </button>
      </div>

      <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
        {routes.map((route) => (
          <button
            key={route.mode}
            onClick={() => onSelectMode(route.mode)}
            className={`w-full p-4 rounded-lg border-2 transition-all duration-200 ${
              selectedMode === route.mode
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`p-2 rounded-lg ${
                  selectedMode === route.mode ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}
              >
                <Icon name={route.icon as any} size={24} />
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-medium text-text-primary capitalize">{route.mode}</h4>
                <p className="text-sm text-text-secondary">{route.distance}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">{route.duration}</p>
                {route.mode === 'driving' && (
                  <p className={`text-xs font-medium ${getTrafficColor(route.traffic)}`}>
                    {route.traffic} traffic
                  </p>
                )}
              </div>
            </div>

            {selectedMode === route.mode && (
              <div className="flex items-center gap-2 text-xs text-primary">
                <Icon name="CheckCircleIcon" size={16} variant="solid" />
                <span>Selected Route</span>
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-border bg-muted/50">
        <div className="flex items-start gap-2 text-xs text-text-secondary">
          <Icon name="InformationCircleIcon" size={16} className="mt-0.5 shrink-0" />
          <p>
            Travel times are estimates based on current traffic conditions and may vary. Emergency
            routes prioritize fastest arrival time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RouteComparison;