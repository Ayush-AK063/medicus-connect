import Icon from '@/components/ui/AppIcon';

interface Activity {
  id: number;
  type: 'appointment' | 'search' | 'review' | 'save' | 'emergency';
  title: string;
  description: string;
  timestamp: string;
  facilityName?: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

const RecentActivity = ({ activities }: RecentActivityProps) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'appointment':
        return { name: 'CalendarIcon', color: 'text-primary', bg: 'bg-primary/10' };
      case 'search':
        return { name: 'MagnifyingGlassIcon', color: 'text-secondary', bg: 'bg-secondary/10' };
      case 'review':
        return { name: 'StarIcon', color: 'text-warning', bg: 'bg-warning/10' };
      case 'save':
        return { name: 'BookmarkIcon', color: 'text-teal-green', bg: 'bg-teal-green/10' };
      case 'emergency':
        return { name: 'ExclamationTriangleIcon', color: 'text-error', bg: 'bg-error/10' };
      default:
        return { name: 'BellIcon', color: 'text-text-secondary', bg: 'bg-muted' };
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name="ClockIcon" size={24} className="text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-heading font-bold text-text-primary">Recent Activity</h2>
            <p className="text-sm text-text-secondary mt-0.5">Your healthcare journey timeline</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const iconConfig = getActivityIcon(activity.type);
            return (
              <div key={activity.id} className="flex items-start space-x-4">
                <div className={`shrink-0 w-10 h-10 rounded-full ${iconConfig.bg} flex items-center justify-center`}>
                  <Icon name={iconConfig.name as any} size={20} className={iconConfig.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-base font-heading font-bold text-text-primary">
                      {activity.title}
                    </h3>
                    <span className="text-xs text-text-secondary whitespace-nowrap ml-2">
                      {activity.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-1">{activity.description}</p>
                  {activity.facilityName && (
                    <div className="flex items-center space-x-1 text-primary">
                      <Icon name="BuildingOffice2Icon" size={14} />
                      <span className="text-xs font-medium">{activity.facilityName}</span>
                    </div>
                  )}
                </div>
                {index < activities.length - 1 && (
                  <div className="absolute left-[29px] top-12 w-0.5 h-full bg-border" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;