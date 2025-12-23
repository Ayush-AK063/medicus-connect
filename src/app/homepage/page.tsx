import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HomepageInteractive from './components/HomepageInteractive';
import TrustSignals from './components/TrustSignals';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Homepage - MedicusConnect',
  description: 'Find quality healthcare facilities near you with real-time availability, verified providers, and emergency care access. Connect with trusted medical professionals instantly.',
};

export default function Homepage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-16">
        <HomepageInteractive />

        <section className="py-16 px-4 lg:px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <TrustSignals />
          </div>
        </section>

        <section className="py-16 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-center text-white shadow-lg">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Ready to Find Your Healthcare Provider?
              </h2>
              <p className="text-lg mb-8 opacity-90">
                Join thousands of patients who trust MedicusConnect for their healthcare needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/search-results"
                  className="px-8 py-4 bg-white text-primary rounded-lg font-heading font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <Icon name="MagnifyingGlassIcon" size={20} />
                  <span>Search Facilities</span>
                </Link>
                <Link
                  href="/emergency-care-finder"
                  className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-heading font-semibold hover:bg-accent/90 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <Icon name="ExclamationTriangleIcon" size={20} />
                  <span>Emergency Care</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t border-border py-12 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="relative">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="40" height="40" rx="8" fill="#1565C0" />
                    <path
                      d="M20 10L12 16V28C12 28.5304 12.2107 29.0391 12.5858 29.4142C12.9609 29.7893 13.4696 30 14 30H18V22H22V30H26C26.5304 30 27.0391 29.7893 27.4142 29.4142C27.7893 29.0391 28 28.5304 28 28V16L20 10Z"
                      fill="white"
                    />
                    <circle cx="20" cy="18" r="2" fill="#26A69A" />
                  </svg>
                </div>
                <span className="text-xl font-heading font-bold text-primary">MedicusConnect</span>
              </div>
              <p className="text-sm text-text-secondary">
                Your trusted guide to quality healthcare facilities and verified medical providers.
              </p>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/search-results" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Search Facilities
                  </Link>
                </li>
                <li>
                  <Link href="/interactive-map" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Map View
                  </Link>
                </li>
                <li>
                  <Link href="/emergency-care-finder" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Emergency Care
                  </Link>
                </li>
                <li>
                  <Link href="/health-resources" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Health Resources
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/user-dashboard" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    My Dashboard
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Connect</h3>
              <div className="flex space-x-3 mb-4">
                <a href="#" className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                  <Icon name="ShareIcon" size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                  <Icon name="ChatBubbleLeftIcon" size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                  <Icon name="EnvelopeIcon" size={20} />
                </a>
              </div>
              <p className="text-sm text-text-secondary">
                Emergency Hotline:<br />
                <span className="font-heading font-semibold text-accent">1-800-MEDICUS</span>
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-sm text-text-secondary">
                &copy; {currentYear} MedicusConnect. All rights reserved.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="ShieldCheckIcon" size={16} className="text-success" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="LockClosedIcon" size={16} className="text-primary" />
                  <span>Secure Platform</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}