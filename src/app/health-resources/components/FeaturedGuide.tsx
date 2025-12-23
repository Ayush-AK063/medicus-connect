import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface FeaturedGuideProps {
  guide: {
    title: string;
    description: string;
    image: string;
    alt: string;
    author: string;
    date: string;
    readTime: string;
    link: string;
  };
}

export default function FeaturedGuide({ guide }: FeaturedGuideProps) {
  return (
    <div className="bg-gradient-to-r from-primary to-secondary rounded-xl overflow-hidden shadow-modal">
      <div className="grid md:grid-cols-2 gap-0">
        <div className="relative h-64 md:h-auto overflow-hidden">
          <AppImage
            src={guide.image}
            alt={guide.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
        </div>

        <div className="p-8 flex flex-col justify-center text-primary-foreground">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="StarIcon" size={20} className="text-accent" />
            <span className="text-xs font-mono font-medium uppercase tracking-wide">Featured Guide</span>
          </div>

          <h2 className="text-3xl font-heading font-bold mb-4">{guide.title}</h2>
          <p className="text-primary-foreground/90 mb-6 leading-relaxed">{guide.description}</p>

          <div className="flex items-center space-x-6 mb-6 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="UserCircleIcon" size={16} />
              <span>{guide.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="ClockIcon" size={16} />
              <span>{guide.readTime}</span>
            </div>
          </div>

          <Link
            href={guide.link}
            className="inline-flex items-center space-x-2 bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-lg font-heading font-medium transition-all duration-200 shadow-card hover:shadow-modal w-fit"
          >
            <span>Read Full Guide</span>
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}