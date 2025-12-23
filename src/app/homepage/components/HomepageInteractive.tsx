'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import HeroSearch from './HeroSearch';
import EmergencyBanner from './EmergencyBanner';
import QuickFilters from './QuickFilters';
import CategoryGrid from './CategoryGrid';
import FeaturedFacilities from './FeaturedFacilities';
import ReviewsCarousel from './ReviewsCarousel';

export default function HomepageInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleSearch = (query: string, location: string) => {
    if (!isHydrated) return;
    router.push(`/search-results?q=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}`);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="pt-24 pb-16 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="h-64 bg-muted rounded-2xl animate-pulse" />
            <div className="h-48 bg-muted rounded-2xl animate-pulse" />
            <div className="h-96 bg-muted rounded-2xl animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-background py-16 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4">
              Find Quality Healthcare,{' '}
              <span className="text-primary">Near You</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
              Connect with verified medical facilities, check real-time availability, and access emergency care instantly
            </p>
          </div>

          <HeroSearch onSearch={handleSearch} />

          <div className="mt-8">
            <QuickFilters />
          </div>
        </div>
      </section>

      <section className="px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <EmergencyBanner />
        </div>
      </section>

      <section className="px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <CategoryGrid />
        </div>
      </section>

      <section className="px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <FeaturedFacilities />
        </div>
      </section>

      <section className="px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <ReviewsCarousel />
        </div>
      </section>
    </div>
  );
}