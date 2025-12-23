'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Icon from '@/components/ui/AppIcon';
import MapControls from './MapControls';
import MapLegend from './MapLegend';
import FacilityMarkerCard from './FacilityMarkerCard';
import SearchWithinMap from './SearchWithinMap';
import RouteComparison from './RouteComparison';
import CurrentLocationButton from './CurrentLocationButton';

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
  lat: number;
  lng: number;
}

interface Route {
  mode: 'driving' | 'walking' | 'transit' | 'bicycling';
  duration: string;
  distance: string;
  traffic: 'light' | 'moderate' | 'heavy';
  icon: string;
}

interface SearchFilters {
  facilityType: string;
  openNow: boolean;
  emergency: boolean;
  acceptingPatients: boolean;
}

const InteractiveMapClient = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [mapView, setMapView] = useState<'roadmap' | 'satellite' | 'terrain'>('roadmap');
  const [trafficEnabled, setTrafficEnabled] = useState(false);
  const [heatmapEnabled, setHeatmapEnabled] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [showRouteComparison, setShowRouteComparison] = useState(false);
  const [selectedRouteMode, setSelectedRouteMode] = useState('driving');
  const [isLocating, setIsLocating] = useState(false);
  const [userLocation, setUserLocation] = useState({ lat: 40.7128, lng: -74.006 });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockFacilities: Facility[] = [
  {
    id: 1,
    name: 'Metropolitan General Hospital',
    type: 'Hospital - Full Service',
    address: '123 Healthcare Boulevard, New York, NY 10001',
    distance: '0.8 mi',
    status: 'open',
    rating: 4.7,
    reviewCount: 1243,
    image: "https://images.unsplash.com/photo-1656932867014-1f86699fc7c4",
    alt: 'Modern hospital building exterior with glass facade and emergency entrance',
    phone: '(212) 555-0100',
    emergency: true,
    waitTime: '15-20 min',
    lat: 40.7138,
    lng: -74.007
  },
  {
    id: 2,
    name: 'Downtown Medical Clinic',
    type: 'Clinic - Primary Care',
    address: '456 Wellness Street, New York, NY 10002',
    distance: '1.2 mi',
    status: 'open',
    rating: 4.5,
    reviewCount: 892,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14589476d-1766294695509.png",
    alt: 'Clean modern medical clinic waiting room with comfortable seating',
    phone: '(212) 555-0200',
    emergency: false,
    lat: 40.7148,
    lng: -74.008
  },
  {
    id: 3,
    name: 'City Emergency Care Center',
    type: 'Emergency Center - 24/7',
    address: '789 Urgent Avenue, New York, NY 10003',
    distance: '0.5 mi',
    status: 'open',
    rating: 4.8,
    reviewCount: 2156,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15dec0233-1765232344550.png",
    alt: 'Emergency care center entrance with bright red emergency signage',
    phone: '(212) 555-0300',
    emergency: true,
    waitTime: '10-15 min',
    lat: 40.7118,
    lng: -74.005
  },
  {
    id: 4,
    name: 'Heart & Vascular Specialty Center',
    type: 'Specialty Center - Cardiology',
    address: '321 Cardiac Drive, New York, NY 10004',
    distance: '1.5 mi',
    status: 'closing-soon',
    rating: 4.9,
    reviewCount: 567,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18e00b8e0-1764832720130.png",
    alt: 'Modern cardiology center with advanced medical equipment visible through windows',
    phone: '(212) 555-0400',
    emergency: false,
    lat: 40.7158,
    lng: -74.009
  }];


  const mockRoutes: Route[] = [
  {
    mode: 'driving',
    duration: '8 min',
    distance: '0.8 mi',
    traffic: 'light',
    icon: 'TruckIcon'
  },
  {
    mode: 'walking',
    duration: '16 min',
    distance: '0.8 mi',
    traffic: 'light',
    icon: 'UserIcon'
  },
  {
    mode: 'transit',
    duration: '12 min',
    distance: '0.9 mi',
    traffic: 'moderate',
    icon: 'BuildingLibraryIcon'
  },
  {
    mode: 'bicycling',
    duration: '5 min',
    distance: '0.8 mi',
    traffic: 'light',
    icon: 'BoltIcon'
  }];


  const handleGetDirections = (facility: Facility) => {
    setShowRouteComparison(true);
  };

  const handleCall = (phone: string) => {
    if (isHydrated && typeof window !== 'undefined') {
      window.location.href = `tel:${phone}`;
    }
  };

  const handleSearch = (query: string, filters: SearchFilters) => {
    console.log('Searching:', query, filters);
  };

  const handleLocateUser = () => {
    setIsLocating(true);
    setTimeout(() => {
      setUserLocation({ lat: 40.7128, lng: -74.006 });
      setIsLocating(false);
    }, 1000);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <div className="w-full h-[calc(100vh-4rem)] bg-muted animate-pulse" />
        </main>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-16">
        <div className="relative w-full h-[calc(100vh-4rem)] bg-muted overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Healthcare Facilities Map"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${userLocation.lat},${userLocation.lng}&z=14&output=embed`}
            className="w-full h-full" />


          <SearchWithinMap onSearch={handleSearch} />

          <MapControls
            onViewChange={setMapView}
            onTrafficToggle={setTrafficEnabled}
            onHeatmapToggle={setHeatmapEnabled}
            currentView={mapView}
            trafficEnabled={trafficEnabled}
            heatmapEnabled={heatmapEnabled} />


          <MapLegend />

          <CurrentLocationButton onLocate={handleLocateUser} isLocating={isLocating} />

          {selectedFacility &&
          <FacilityMarkerCard
            facility={selectedFacility}
            onClose={() => setSelectedFacility(null)}
            onGetDirections={handleGetDirections}
            onCall={handleCall} />

          }

          {showRouteComparison &&
          <RouteComparison
            routes={mockRoutes}
            selectedMode={selectedRouteMode}
            onSelectMode={setSelectedRouteMode}
            onClose={() => setShowRouteComparison(false)} />

          }

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 bg-card shadow-lg rounded-full px-4 py-2 flex items-center gap-2">
            <Icon name="BuildingOffice2Icon" size={16} className="text-primary" />
            <span className="text-sm font-medium text-text-primary">
              {mockFacilities.length} facilities in view
            </span>
          </div>

          <button
            onClick={() => setSelectedFacility(mockFacilities[0])}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium shadow-lg hover:bg-primary/90 transition-colors duration-200 flex items-center gap-2">

            <Icon name="MapPinIcon" size={20} variant="solid" />
            View Sample Facility
          </button>
        </div>
      </main>
    </div>);

};

export default InteractiveMapClient;