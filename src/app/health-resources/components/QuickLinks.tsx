import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface QuickLink {
  id: number;
  title: string;
  icon: string;
  link: string;
  color: string;
}

interface QuickLinksProps {
  links: QuickLink[];
}

export default function QuickLinks({ links }: QuickLinksProps) {
  return (
    <div className="bg-card rounded-xl shadow-card p-6 border border-border">
      <h3 className="text-lg font-heading font-bold text-text-primary mb-4 flex items-center space-x-2">
        <Icon name="BoltIcon" size={20} className="text-accent" />
        <span>Quick Access</span>
      </h3>

      <div className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.id}
            href={link.link}
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-all duration-200 group"
          >
            <div className={`p-2 rounded-lg ${link.color}`}>
              <Icon name={link.icon as any} size={20} className="text-white" />
            </div>
            <span className="text-sm font-heading font-medium text-text-primary group-hover:text-primary transition-colors duration-200">
              {link.title}
            </span>
            <Icon
              name="ChevronRightIcon"
              size={16}
              className="ml-auto text-text-secondary group-hover:text-primary group-hover:translate-x-1 transition-all duration-200"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}