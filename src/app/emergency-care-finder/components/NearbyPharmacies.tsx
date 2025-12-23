'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Pharmacy {
  id: number;
  name: string;
  distance: string;
  status: 'open' | 'closed';
  hours: string;
  phone: string;
  address: string;
  image: string;
  alt: string;
  is24x7: boolean;
  lat: number;
  lng: number;
}

interface NearbyPharmaciesProps {
  onCall: (phone: string) => void;
  onDirections: (lat: number, lng: number) => void;
}

const NearbyPharmacies = ({ onCall, onDirections }: NearbyPharmaciesProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const pharmacies: Pharmacy[] = [
  {
    id: 1,
    name: "CVS Pharmacy",
    distance: "0.3 mi",
    status: "open",
    hours: "Open until 10:00 PM",
    phone: "(555) 123-4567",
    address: "123 Main Street, Downtown",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_160d226a2-1765811529174.png",
    alt: "Modern CVS pharmacy storefront with bright red signage and glass entrance doors",
    is24x7: false,
    lat: 40.7589,
    lng: -73.9851
  },
  {
    id: 2,
    name: "Walgreens 24/7",
    distance: "0.5 mi",
    status: "open",
    hours: "Open 24 Hours",
    phone: "(555) 234-5678",
    address: "456 Oak Avenue, Medical District",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_12db3fa26-1765549674518.png",
    alt: "Walgreens pharmacy interior with well-lit aisles and prescription counter",
    is24x7: true,
    lat: 40.7614,
    lng: -73.9776
  },
  {
    id: 3,
    name: "Rite Aid Express",
    distance: "0.8 mi",
    status: "open",
    hours: "Open until 9:00 PM",
    phone: "(555) 345-6789",
    address: "789 Elm Street, City Center",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_153d65b95-1765053106122.png",
    alt: "Rite Aid pharmacy with colorful medication shelves and professional staff at counter",
    is24x7: false,
    lat: 40.7489,
    lng: -73.9680
  }];


  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg shadow-card border border-border p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
            <Icon name="BuildingStorefrontIcon" size={24} className="text-secondary" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold text-text-primary">Nearby Pharmacies</h2>
            <p className="text-sm text-text-secondary">For prescription needs</p>
          </div>
        </div>

        <div className="space-y-3">
          {pharmacies.map((pharmacy) =>
          <div key={pharmacy.id} className="border border-border rounded-lg p-4 hover:shadow-card transition-shadow duration-200">
              <div className="flex items-start space-x-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                  <AppImage
                  src={pharmacy.image}
                  alt={pharmacy.alt}
                  className="w-full h-full object-cover" />

                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-heading font-bold text-text-primary">{pharmacy.name}</h3>
                    {pharmacy.is24x7 &&
                  <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-heading font-semibold rounded-full ml-2">
                        24/7
                      </span>
                  }
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  pharmacy.status === 'open' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`
                  }>
                      {pharmacy.status === 'open' ? 'Open' : 'Closed'}
                    </span>
                    <span className="text-xs text-text-secondary">{pharmacy.hours}</span>
                  </div>
                  <p className="text-sm text-text-secondary mb-2">{pharmacy.address}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-heading font-semibold text-primary">{pharmacy.distance}</span>
                    <button className="flex items-center space-x-1 text-sm text-primary hover:text-primary/80 transition-colors duration-200">
                      <Icon name="PhoneIcon" size={16} />
                      <span>Call</span>
                    </button>
                    <button className="flex items-center space-x-1 text-sm text-secondary hover:text-secondary/80 transition-colors duration-200">
                      <Icon name="MapIcon" size={16} />
                      <span>Directions</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>);

  }

  return (
    <div className="bg-card rounded-lg shadow-card border border-border p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
          <Icon name="BuildingStorefrontIcon" size={24} className="text-secondary" />
        </div>
        <div>
          <h2 className="text-lg font-heading font-bold text-text-primary">Nearby Pharmacies</h2>
          <p className="text-sm text-text-secondary">For prescription needs</p>
        </div>
      </div>

      <div className="space-y-3">
        {pharmacies.map((pharmacy) =>
        <div key={pharmacy.id} className="border border-border rounded-lg p-4 hover:shadow-card transition-shadow duration-200">
            <div className="flex items-start space-x-3">
              <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                <AppImage
                src={pharmacy.image}
                alt={pharmacy.alt}
                className="w-full h-full object-cover" />

              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-heading font-bold text-text-primary">{pharmacy.name}</h3>
                  {pharmacy.is24x7 &&
                <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-heading font-semibold rounded-full ml-2">
                      24/7
                    </span>
                }
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                pharmacy.status === 'open' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`
                }>
                    {pharmacy.status === 'open' ? 'Open' : 'Closed'}
                  </span>
                  <span className="text-xs text-text-secondary">{pharmacy.hours}</span>
                </div>
                <p className="text-sm text-text-secondary mb-2">{pharmacy.address}</p>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-heading font-semibold text-primary">{pharmacy.distance}</span>
                  <button
                  onClick={() => onCall(pharmacy.phone)}
                  className="flex items-center space-x-1 text-sm text-primary hover:text-primary/80 transition-colors duration-200">

                    <Icon name="PhoneIcon" size={16} />
                    <span>Call</span>
                  </button>
                  <button
                  onClick={() => onDirections(pharmacy.lat, pharmacy.lng)}
                  className="flex items-center space-x-1 text-sm text-secondary hover:text-secondary/80 transition-colors duration-200">

                    <Icon name="MapIcon" size={16} />
                    <span>Directions</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>);

};

export default NearbyPharmacies;