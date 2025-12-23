import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface ResourceCardProps {
  resource: {
    id: number;
    title: string;
    category: string;
    description: string;
    image: string;
    alt: string;
    readTime: string;
    downloads: number;
    icon: string;
    link: string;
  };
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Link
      href={resource.link}
      className="group bg-card rounded-xl shadow-card hover:shadow-modal transition-all duration-300 overflow-hidden border border-border hover:border-primary"
    >
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={resource.image}
          alt={resource.alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <span className="text-xs font-mono font-medium text-primary">
            {resource.readTime}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name={resource.icon as any} size={20} className="text-primary" />
          </div>
          <span className="text-xs font-mono font-medium text-text-secondary uppercase tracking-wide">
            {resource.category}
          </span>
        </div>

        <h3 className="text-lg font-heading font-bold text-text-primary mb-2 group-hover:text-primary transition-colors duration-200">
          {resource.title}
        </h3>

        <p className="text-sm text-text-secondary mb-4 line-clamp-2">
          {resource.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Icon name="ArrowDownTrayIcon" size={16} className="text-text-secondary" />
            <span className="text-xs font-mono text-text-secondary">
              {resource.downloads.toLocaleString()} downloads
            </span>
          </div>

          <div className="flex items-center space-x-1 text-primary group-hover:translate-x-1 transition-transform duration-200">
            <span className="text-sm font-heading font-medium">Read More</span>
            <Icon name="ArrowRightIcon" size={16} />
          </div>
        </div>
      </div>
    </Link>
  );
}