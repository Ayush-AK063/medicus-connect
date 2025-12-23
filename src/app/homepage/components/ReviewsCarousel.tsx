'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Review {
  id: number;
  patientName: string;
  patientImage: string;
  patientAlt: string;
  facilityName: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
}

export default function ReviewsCarousel() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const reviews: Review[] = [
  {
    id: 1,
    patientName: "Sarah Johnson",
    patientImage: "https://img.rocket.new/generatedImages/rocket_gen_img_10df5a971-1765003957966.png",
    patientAlt: "Professional woman with brown hair in blue blazer smiling at camera",
    facilityName: "City General Hospital",
    rating: 5,
    review: "Exceptional care during my emergency visit. The staff was professional, compassionate, and efficient. The facility was clean and well-maintained. Highly recommend!",
    date: "2 days ago",
    verified: true
  },
  {
    id: 2,
    patientName: "Michael Chen",
    patientImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1ecb5f28a-1763295349952.png",
    patientAlt: "Asian man with short black hair in casual shirt smiling outdoors",
    facilityName: "Wellness Family Clinic",
    rating: 5,
    review: "Dr. Martinez and her team provided excellent pediatric care for my daughter. The appointment was on time, and they took the time to answer all our questions.",
    date: "1 week ago",
    verified: true
  },
  {
    id: 3,
    patientName: "Emily Rodriguez",
    patientImage: "https://img.rocket.new/generatedImages/rocket_gen_img_15b464a88-1763295144595.png",
    patientAlt: "Hispanic woman with long dark hair in professional attire smiling",
    facilityName: "Advanced Cardiac Center",
    rating: 5,
    review: "Outstanding cardiac care facility. The cardiologist was thorough in explaining my condition and treatment options. State-of-the-art equipment and caring staff.",
    date: "2 weeks ago",
    verified: true
  }];


  const handlePrevReview = () => {
    if (!isHydrated) return;
    setCurrentReview((prev) => prev === 0 ? reviews.length - 1 : prev - 1);
  };

  const handleNextReview = () => {
    if (!isHydrated) return;
    setCurrentReview((prev) => prev === reviews.length - 1 ? 0 : prev + 1);
  };

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-muted rounded-lg w-64 animate-pulse" />
        <div className="h-64 bg-muted rounded-2xl animate-pulse" />
      </div>);

  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">Patient Reviews</h2>
          <p className="text-text-secondary mt-1">Real experiences from verified patients</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrevReview}
            className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-colors duration-200"
            aria-label="Previous review">

            <Icon name="ChevronLeftIcon" size={20} />
          </button>
          <button
            onClick={handleNextReview}
            className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-colors duration-200"
            aria-label="Next review">

            <Icon name="ChevronRightIcon" size={20} />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentReview * 100}%)` }}>

          {reviews.map((review) =>
          <div key={review.id} className="w-full shrink-0">
              <div className="bg-card rounded-2xl p-8 border border-border shadow-card">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0">
                    <AppImage
                    src={review.patientImage}
                    alt={review.patientAlt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-heading font-semibold text-foreground">{review.patientName}</h3>
                      {review.verified &&
                    <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-0.5 rounded-full">
                          <Icon name="CheckBadgeIcon" size={14} />
                          <span className="text-xs font-mono font-medium">Verified</span>
                        </div>
                    }
                    </div>
                    <p className="text-sm text-text-secondary">{review.facilityName}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(review.rating)].map((_, i) =>
                  <Icon key={i} name="StarIcon" size={16} className="text-warning fill-current" />
                  )}
                  </div>
                </div>

                <p className="text-foreground leading-relaxed mb-4">{review.review}</p>

                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <span>{review.date}</span>
                  <button className="text-primary hover:text-primary/80 font-medium transition-colors duration-200">
                    Read Full Review
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {reviews.map((_, index) =>
          <button
            key={index}
            onClick={() => setCurrentReview(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
            currentReview === index ? 'bg-primary w-8' : 'bg-muted'}`
            }
            aria-label={`Go to review ${index + 1}`} />

          )}
        </div>
      </div>
    </div>);

}