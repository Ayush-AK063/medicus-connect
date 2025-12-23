'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Facility {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  distance: string;
  status: 'open' | 'closed';
  waitTime: string;
  image: string;
  alt: string;
  verified: boolean;
  insurance: string[];
}

export default function FeaturedFacilities() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const facilities: Facility[] = [
  {
    id: 1,
    name: "City General Hospital",
    specialty: "Multi-Specialty Hospital",
    rating: 4.8,
    reviews: 1247,
    distance: "2.3 mi",
    status: "open",
    waitTime: "15 min",
    image: "https://images.unsplash.com/photo-1656932867014-1f86699fc7c4",
    alt: "Modern hospital building exterior with glass facade and emergency entrance",
    verified: true,
    insurance: ["Medicare", "Medicaid", "Blue Cross"]
  },
  {
    id: 2,
    name: "Wellness Family Clinic",
    specialty: "Primary Care & Pediatrics",
    rating: 4.9,
    reviews: 892,
    distance: "1.8 mi",
    status: "open",
    waitTime: "10 min",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1464f4079-1765653642859.png",
    alt: "Bright modern clinic waiting room with comfortable seating and natural light",
    verified: true,
    insurance: ["Aetna", "Cigna", "UnitedHealthcare"]
  },
  {
    id: 3,
    name: "Advanced Cardiac Center",
    specialty: "Cardiology & Heart Surgery",
    rating: 4.7,
    reviews: 634,
    distance: "4.2 mi",
    status: "open",
    waitTime: "25 min",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a678ba19-1766083992743.png",
    alt: "State-of-the-art cardiac care facility with advanced medical equipment",
    verified: true,
    insurance: ["Medicare", "Blue Cross", "Humana"]
  }];


  const handlePrevSlide = () => {
    if (!isHydrated) return;
    setCurrentSlide((prev) => prev === 0 ? facilities.length - 1 : prev - 1);
  };

  const handleNextSlide = () => {
    if (!isHydrated) return;
    setCurrentSlide((prev) => prev === facilities.length - 1 ? 0 : prev + 1);
  };

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-muted rounded-lg w-64 animate-pulse" />
        <div className="relative">
          <div className="h-96 bg-muted rounded-2xl animate-pulse" />
        </div>
      </div>);

  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">Featured Facilities</h2>
          <p className="text-text-secondary mt-1">Top-rated healthcare providers near you</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrevSlide}
            className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-colors duration-200"
            aria-label="Previous facility">

            <Icon name="ChevronLeftIcon" size={20} />
          </button>
          <button
            onClick={handleNextSlide}
            className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-colors duration-200"
            aria-label="Next facility">

            <Icon name="ChevronRightIcon" size={20} />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}>

          {facilities.map((facility) =>
          <div key={facility.id} className="w-full shrink-0">
              <div className="bg-card rounded-2xl overflow-hidden shadow-card border border-border">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-full overflow-hidden">
                    <AppImage
                    src={facility.image}
                    alt={facility.alt}
                    className="w-full h-full object-cover" />

                    {facility.verified &&
                  <div className="absolute top-4 left-4 bg-success text-success-foreground px-3 py-1 rounded-full flex items-center space-x-1 shadow-lg">
                        <Icon name="CheckBadgeIcon" size={16} />
                        <span className="text-xs font-mono font-medium">Verified</span>
                      </div>
                  }
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full flex items-center space-x-1 shadow-lg ${
                  facility.status === 'open' ? 'bg-success text-success-foreground' : 'bg-error text-error-foreground'}`
                  }>
                      <div className="w-2 h-2 bg-current rounded-full animate-breathing" />
                      <span className="text-xs font-mono font-medium capitalize">{facility.status}</span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-heading font-bold text-foreground mb-2">{facility.name}</h3>
                      <p className="text-text-secondary mb-4">{facility.specialty}</p>

                      <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center space-x-1">
                          <Icon name="StarIcon" size={20} className="text-warning fill-current" />
                          <span className="font-heading font-semibold text-foreground">{facility.rating}</span>
                          <span className="text-text-secondary text-sm">({facility.reviews})</span>
                        </div>
                        <div className="flex items-center space-x-1 text-text-secondary">
                          <Icon name="MapPinIcon" size={16} />
                          <span className="text-sm">{facility.distance}</span>
                        </div>
                      </div>

                      <div className="bg-muted rounded-lg p-4 mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-text-secondary">Current Wait Time</span>
                          <span className="font-heading font-semibold text-success">{facility.waitTime}</span>
                        </div>
                        <div className="text-xs text-text-secondary">
                          Accepts: {facility.insurance.join(", ")}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Link
                      href="/search-results"
                      className="flex-1 h-12 bg-primary text-primary-foreground rounded-lg font-heading font-semibold hover:bg-primary/90 transition-colors duration-200 flex items-center justify-center space-x-2">

                        <Icon name="CalendarIcon" size={20} />
                        <span>Book Appointment</span>
                      </Link>
                      <button className="w-12 h-12 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors duration-200 flex items-center justify-center">
                        <Icon name="PhoneIcon" size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {facilities.map((_, index) =>
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
            currentSlide === index ? 'bg-primary w-8' : 'bg-muted'}`
            }
            aria-label={`Go to slide ${index + 1}`} />

          )}
        </div>
      </div>
    </div>);

}