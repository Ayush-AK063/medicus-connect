'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface MapControlsProps {
  onViewChange: (view: 'roadmap' | 'satellite' | 'terrain') => void;
  onTrafficToggle: (enabled: boolean) => void;
  onHeatmapToggle: (enabled: boolean) => void;
  currentView: 'roadmap' | 'satellite' | 'terrain';
  trafficEnabled: boolean;
  heatmapEnabled: boolean;
}

const MapControls = ({
  onViewChange,
  onTrafficToggle,
  onHeatmapToggle,
  currentView,
  trafficEnabled,
  heatmapEnabled,
}: MapControlsProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-card shadow-lg rounded-lg p-3 hover:bg-muted transition-colors duration-200"
        aria-label="Toggle map controls"
      >
        <Icon name="AdjustmentsHorizontalIcon" size={24} className="text-primary" />
      </button>

      {isExpanded && (
        <div className="bg-card shadow-lg rounded-lg p-4 w-64 animate-in slide-in-from-right">
          <h3 className="font-heading font-semibold text-text-primary mb-3">Map Controls</h3>

          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-text-secondary mb-2 block">
                Map View
              </label>
              <div className="flex gap-2">
                {(['roadmap', 'satellite', 'terrain'] as const).map((view) => (
                  <button
                    key={view}
                    onClick={() => onViewChange(view)}
                    className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                      currentView === view
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-text-secondary hover:bg-muted/80'
                    }`}
                  >
                    {view.charAt(0).toUpperCase() + view.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-border">
              <button
                onClick={() => onTrafficToggle(!trafficEnabled)}
                className="flex items-center justify-between w-full py-2"
              >
                <div className="flex items-center gap-2">
                  <Icon
                    name="SignalIcon"
                    size={20}
                    className={trafficEnabled ? 'text-primary' : 'text-text-secondary'}
                  />
                  <span className="text-sm font-medium text-text-primary">Traffic Layer</span>
                </div>
                <div
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    trafficEnabled ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform duration-200 ${
                      trafficEnabled ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </div>
              </button>

              <button
                onClick={() => onHeatmapToggle(!heatmapEnabled)}
                className="flex items-center justify-between w-full py-2 mt-2"
              >
                <div className="flex items-center gap-2">
                  <Icon
                    name="FireIcon"
                    size={20}
                    className={heatmapEnabled ? 'text-accent' : 'text-text-secondary'}
                  />
                  <span className="text-sm font-medium text-text-primary">Density Heatmap</span>
                </div>
                <div
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    heatmapEnabled ? 'bg-accent' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform duration-200 ${
                      heatmapEnabled ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapControls;