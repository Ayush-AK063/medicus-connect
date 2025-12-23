'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navigationItems = [
    { name: 'Home', href: '/homepage', icon: 'HomeIcon' },
    { name: 'Search', href: '/search-results', icon: 'MagnifyingGlassIcon' },
    { name: 'Map', href: '/interactive-map', icon: 'MapIcon' },
    { name: 'Emergency', href: '/emergency-care-finder', icon: 'ExclamationTriangleIcon' },
  ];

  const moreMenuItems = [
    { name: 'Health Resources', href: '/health-resources', icon: 'BookOpenIcon' },
    { name: 'Dashboard', href: '/user-dashboard', icon: 'ChartBarIcon' },
  ];

  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-card shadow-md' : 'bg-card'
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          <Link href="/homepage" className="flex items-center space-x-2 shrink-0">
            <div className="relative">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 hover:scale-105"
              >
                <rect width="40" height="40" rx="8" fill="#1565C0" />
                <path
                  d="M20 10L12 16V28C12 28.5304 12.2107 29.0391 12.5858 29.4142C12.9609 29.7893 13.4696 30 14 30H18V22H22V30H26C26.5304 30 27.0391 29.7893 27.4142 29.4142C27.7893 29.0391 28 28.5304 28 28V16L20 10Z"
                  fill="white"
                />
                <circle cx="20" cy="18" r="2" fill="#26A69A" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-heading font-bold text-primary leading-none">
                MedicusConnect
              </span>
              <span className="text-xs font-mono text-text-secondary leading-none mt-0.5">
                Healthcare Navigator
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-heading font-medium text-sm transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-primary text-primary-foreground shadow-card'
                    : 'text-text-primary hover:bg-muted hover:text-primary'
                } ${
                  item.href === '/emergency-care-finder' ?'bg-accent text-accent-foreground hover:bg-accent/90 shadow-emergency' :''
                }`}
              >
                <Icon name={item.icon as any} size={20} />
                <span>{item.name}</span>
              </Link>
            ))}

            <div className="relative">
              <button
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg font-heading font-medium text-sm text-text-primary hover:bg-muted hover:text-primary transition-all duration-200"
              >
                <Icon name="EllipsisHorizontalIcon" size={20} />
                <span>More</span>
              </button>

              {isMoreMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-popover rounded-lg shadow-modal border border-border">
                  {moreMenuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMoreMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 hover:bg-muted transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                        isActive(item.href) ? 'bg-muted text-primary' : 'text-text-primary'
                      }`}
                    >
                      <Icon name={item.icon as any} size={20} />
                      <span className="font-medium text-sm">{item.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="hidden lg:flex items-center space-x-3">
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 rounded-full">
              <div className="w-2 h-2 bg-success rounded-full animate-breathing" />
              <span className="text-xs font-mono font-medium text-success">
                1,247 Facilities Available
              </span>
            </div>

            <button className="p-2 rounded-lg hover:bg-muted transition-colors duration-200">
              <Icon name="BellIcon" size={20} className="text-text-secondary" />
            </button>

            <button className="p-2 rounded-lg hover:bg-muted transition-colors duration-200">
              <Icon name="UserCircleIcon" size={20} className="text-text-secondary" />
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors duration-200"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-card z-40">
          <nav className="flex flex-col p-4 space-y-2 h-full overflow-y-auto">
            {[...navigationItems, ...moreMenuItems].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-heading font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-primary text-primary-foreground shadow-card'
                    : 'text-text-primary hover:bg-muted'
                } ${
                  item.href === '/emergency-care-finder' ?'bg-accent text-accent-foreground hover:bg-accent/90 shadow-emergency' :''
                }`}
              >
                <Icon name={item.icon as any} size={24} />
                <span>{item.name}</span>
              </Link>
            ))}

            <div className="pt-4 mt-4 border-t border-border">
              <div className="flex items-center space-x-2 px-4 py-3 bg-success/10 rounded-lg mb-3">
                <div className="w-2 h-2 bg-success rounded-full animate-breathing" />
                <span className="text-sm font-mono font-medium text-success">
                  1,247 Facilities Available
                </span>
              </div>

              <button className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg hover:bg-muted transition-colors duration-200">
                <Icon name="BellIcon" size={24} className="text-text-secondary" />
                <span className="font-medium text-text-primary">Notifications</span>
              </button>

              <button className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg hover:bg-muted transition-colors duration-200">
                <Icon name="UserCircleIcon" size={24} className="text-text-secondary" />
                <span className="font-medium text-text-primary">Profile</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;