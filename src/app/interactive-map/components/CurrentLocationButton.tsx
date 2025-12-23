'use client';

import Icon from '@/components/ui/AppIcon';

interface CurrentLocationButtonProps {
  onLocate: () => void;
  isLocating: boolean;
}

const CurrentLocationButton = ({ onLocate, isLocating }: CurrentLocationButtonProps) => {
  return (
    <button
      onClick={onLocate}
      disabled={isLocating}
      className="absolute bottom-32 right-4 z-10 bg-card shadow-lg rounded-full p-4 hover:bg-muted transition-colors duration-200 disabled:opacity-50"
      aria-label="Center map on current location"
    >
      <Icon
        name="MapPinIcon"
        size={24}
        className={`text-primary ${isLocating ? 'animate-pulse' : ''}`}
        variant="solid"
      />
    </button>
  );
};

export default CurrentLocationButton;