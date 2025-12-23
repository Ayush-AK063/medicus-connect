import Icon from '@/components/ui/AppIcon';

interface StatCardProps {
  icon: string;
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
}

const StatCard = ({ icon, label, value, trend, trendUp }: StatCardProps) => (
  <div className="bg-card rounded-lg p-6 border border-border hover:shadow-card transition-shadow duration-200">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name={icon as any} size={24} className="text-primary" />
          </div>
        </div>
        <p className="text-sm font-medium text-text-secondary mb-1">{label}</p>
        <p className="text-2xl font-heading font-bold text-text-primary">{value}</p>
        {trend && (
          <div className="flex items-center space-x-1 mt-2">
            <Icon
              name={trendUp ? 'ArrowTrendingUpIcon' : 'ArrowTrendingDownIcon'}
              size={16}
              className={trendUp ? 'text-success' : 'text-error'}
            />
            <span className={`text-xs font-medium ${trendUp ? 'text-success' : 'text-error'}`}>
              {trend}
            </span>
          </div>
        )}
      </div>
    </div>
  </div>
);

interface DashboardStatsProps {
  stats: StatCardProps[];
}

const DashboardStats = ({ stats }: DashboardStatsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default DashboardStats;