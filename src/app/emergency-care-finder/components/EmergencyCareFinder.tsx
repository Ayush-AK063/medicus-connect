'use client';

import { useState, useEffect } from 'react';
import EmergencyHeader from './EmergencyHeader';
import EmergencyFilters from './EmergencyFilters';
import SeverityAssessment from './SeverityAssessment';
import EmergencyFacilityCard from './EmergencyFacilityCard';
import EmergencyContacts from './EmergencyContacts';
import NearbyPharmacies from './NearbyPharmacies';
import EmergencyPreparedness from './EmergencyPreparedness';
import Icon from '@/components/ui/AppIcon';

interface EmergencyFacility {
  id: number;
  name: string;
  type: string;
  distance: string;
  waitTime: string;
  status: 'open' | 'busy' | 'critical';
  address: string;
  phone: string;
  image: string;
  alt: string;
  services: string[];
  rating: number;
  reviewCount: number;
  isTraumaCenter: boolean;
  is24x7: boolean;
  lat: number;
  lng: number;
}

const EmergencyCareFinder = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [userLocation, setUserLocation] = useState<string>('');
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [recommendation, setRecommendation] = useState({ severity: '', text: '' });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const facilities: EmergencyFacility[] = [
  {
    id: 1,
    name: "City General Hospital ER",
    type: "Level I Trauma Center",
    distance: "0.8 mi",
    waitTime: "15-20 min",
    status: "open",
    address: "123 Medical Plaza, Downtown District",
    phone: "(555) 100-2000",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15dec0233-1765232344550.png",
    alt: "Modern hospital emergency room entrance with ambulance bay and bright LED signage",
    services: ["Emergency Care", "Trauma Surgery", "Cardiac Care", "Stroke Center"],
    rating: 4.7,
    reviewCount: 1243,
    isTraumaCenter: true,
    is24x7: true,
    lat: 40.7589,
    lng: -73.9851
  },
  {
    id: 2,
    name: "QuickCare Urgent Center",
    type: "Urgent Care Facility",
    distance: "0.3 mi",
    waitTime: "5-10 min",
    status: "open",
    address: "456 Health Street, Medical District",
    phone: "(555) 200-3000",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1464f4079-1765653642859.png",
    alt: "Clean urgent care clinic waiting room with comfortable seating and modern decor",
    services: ["Minor Injuries", "X-Ray", "Lab Tests", "Prescriptions"],
    rating: 4.5,
    reviewCount: 876,
    isTraumaCenter: false,
    is24x7: false,
    lat: 40.7614,
    lng: -73.9776
  },
  {
    id: 3,
    name: "Memorial Hospital Emergency",
    type: "Emergency Department",
    distance: "1.2 mi",
    waitTime: "45-60 min",
    status: "busy",
    address: "789 Care Avenue, Riverside",
    phone: "(555) 300-4000",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18f55a548-1766083991922.png",
    alt: "Hospital emergency department with medical staff attending to patients in modern facility",
    services: ["Emergency Care", "Pediatric ER", "Imaging", "Surgery"],
    rating: 4.3,
    reviewCount: 2156,
    isTraumaCenter: false,
    is24x7: true,
    lat: 40.7489,
    lng: -73.9680
  },
  {
    id: 4,
    name: "Riverside Trauma Center",
    type: "Level II Trauma Center",
    distance: "2.1 mi",
    waitTime: "90+ min",
    status: "critical",
    address: "321 Emergency Blvd, North District",
    phone: "(555) 400-5000",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fc250588-1766351472139.png",
    alt: "Large trauma center building with helicopter landing pad and emergency vehicle entrance",
    services: ["Trauma Care", "Neurosurgery", "Burn Unit", "ICU"],
    rating: 4.8,
    reviewCount: 3421,
    isTraumaCenter: true,
    is24x7: true,
    lat: 40.7712,
    lng: -73.9632
  }];


  const handleLocationDetect = () => {
    setIsDetectingLocation(true);
    setTimeout(() => {
      setUserLocation('Downtown District, City Center');
      setIsDetectingLocation(false);
    }, 2000);
  };

  const handleFilterChange = (filters: any[]) => {
    console.log('Filters changed:', filters);
  };

  const handleAssessmentComplete = (severity: string, recommendationText: string) => {
    setRecommendation({ severity, text: recommendationText });
    setShowRecommendation(true);
  };

  const handleCall = (phone: string) => {
    if (isHydrated && typeof window !== 'undefined') {
      window.location.href = `tel:${phone}`;
    }
  };

  const handleDirections = (lat: number, lng: number) => {
    if (isHydrated && typeof window !== 'undefined') {
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <EmergencyHeader onLocationDetect={() => {}} isDetectingLocation={false} />
        <EmergencyFilters onFilterChange={() => {}} />
        <main className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <SeverityAssessment onAssessmentComplete={() => {}} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {facilities.slice(0, 4).map((facility) =>
                <EmergencyFacilityCard
                  key={facility.id}
                  facility={facility}
                  onCall={() => {}}
                  onDirections={() => {}} />

                )}
              </div>
            </div>
            <div className="space-y-6">
              <EmergencyContacts onCall={() => {}} />
              <NearbyPharmacies onCall={() => {}} onDirections={() => {}} />
              <EmergencyPreparedness />
            </div>
          </div>
        </main>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <EmergencyHeader
        onLocationDetect={handleLocationDetect}
        isDetectingLocation={isDetectingLocation} />

      <EmergencyFilters onFilterChange={handleFilterChange} />

      {userLocation &&
      <div className="bg-success/10 border-b border-success/20 py-3 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="MapPinIcon" size={20} className="text-success" variant="solid" />
              <span className="text-sm font-medium text-success">Location: {userLocation}</span>
            </div>
            <button
            onClick={() => setUserLocation('')}
            className="text-sm text-success hover:text-success/80 transition-colors duration-200">

              Change
            </button>
          </div>
        </div>
      }

      {showRecommendation &&
      <div className={`border-b py-4 px-4 lg:px-6 ${
      recommendation.severity === 'critical' ? 'bg-error/10 border-error/20' :
      recommendation.severity === 'urgent' ? 'bg-warning/10 border-warning/20' : 'bg-primary/10 border-primary/20'}`
      }>
          <div className="max-w-7xl mx-auto">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <Icon
                name="ExclamationTriangleIcon"
                size={24}
                className={
                recommendation.severity === 'critical' ? 'text-error' :
                recommendation.severity === 'urgent' ? 'text-warning' : 'text-primary'
                }
                variant="solid" />

                <div>
                  <h3 className="font-heading font-bold text-text-primary mb-1">
                    {recommendation.severity === 'critical' ? 'CRITICAL - Immediate Action Required' :
                  recommendation.severity === 'urgent' ? 'Urgent Care Recommended' : 'Routine Care Suggested'}
                  </h3>
                  <p className="text-sm text-text-secondary">{recommendation.text}</p>
                </div>
              </div>
              <button
              onClick={() => setShowRecommendation(false)}
              className="p-1 hover:bg-card/50 rounded transition-colors duration-200">

                <Icon name="XMarkIcon" size={20} className="text-text-secondary" />
              </button>
            </div>
          </div>
        </div>
      }

      <main className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <SeverityAssessment onAssessmentComplete={handleAssessmentComplete} />

            <div className="flex items-center justify-between">
              <h2 className="text-xl font-heading font-bold text-text-primary">
                Nearby Emergency Facilities
              </h2>
              <button className="flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-colors duration-200">
                <Icon name="AdjustmentsHorizontalIcon" size={20} />
                <span>Sort</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {facilities.map((facility) =>
              <EmergencyFacilityCard
                key={facility.id}
                facility={facility}
                onCall={handleCall}
                onDirections={handleDirections} />

              )}
            </div>
          </div>

          <div className="space-y-6">
            <EmergencyContacts onCall={handleCall} />
            <NearbyPharmacies onCall={handleCall} onDirections={handleDirections} />
            <EmergencyPreparedness />
          </div>
        </div>
      </main>
    </div>);

};

export default EmergencyCareFinder;