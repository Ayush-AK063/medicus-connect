'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setIsSubscribed(false);
      }, 3000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-secondary to-primary rounded-xl p-8 text-primary-foreground">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="EnvelopeIcon" size={24} />
        <h3 className="text-2xl font-heading font-bold">Stay Informed</h3>
      </div>

      <p className="mb-6 text-primary-foreground/90">
        Subscribe to receive the latest health resources, guides, and wellness tips directly to your inbox.
      </p>

      {isSubscribed ? (
        <div className="flex items-center space-x-2 bg-success/20 text-success-foreground px-4 py-3 rounded-lg">
          <Icon name="CheckCircleIcon" size={20} />
          <span className="font-heading font-medium">Successfully subscribed!</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 px-4 py-3 rounded-lg bg-card text-text-primary border border-border focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-heading font-medium transition-all duration-200 shadow-card hover:shadow-modal flex items-center justify-center space-x-2"
          >
            <span>Subscribe</span>
            <Icon name="PaperAirplaneIcon" size={20} />
          </button>
        </form>
      )}
    </div>
  );
}