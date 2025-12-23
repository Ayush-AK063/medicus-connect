import Icon from '@/components/ui/AppIcon';

interface TrustMetric {
  id: number;
  icon: string;
  value: string;
  label: string;
  color: string;
}

export default function TrustSignals() {
  const trustMetrics: TrustMetric[] = [
    { id: 1, icon: "ShieldCheckIcon", value: "100%", label: "Verified Facilities", color: "text-success" },
    { id: 2, icon: "ClockIcon", value: "Real-Time", label: "Availability Updates", color: "text-primary" },
    { id: 3, icon: "StarIcon", value: "50K+", label: "Patient Reviews", color: "text-warning" },
    { id: 4, icon: "BuildingOfficeIcon", value: "1,247", label: "Healthcare Providers", color: "text-secondary" }
  ];

  return (
    <div className="bg-card rounded-2xl p-8 border border-border shadow-card">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
          Why Trust MedicusConnect?
        </h2>
        <p className="text-text-secondary">
          Your health deserves verified, reliable healthcare information
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {trustMetrics.map((metric) => (
          <div key={metric.id} className="text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name={metric.icon as any} size={32} className={metric.color} />
            </div>
            <div className="font-heading font-bold text-2xl text-foreground mb-1">{metric.value}</div>
            <div className="text-sm text-text-secondary">{metric.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-border">
        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center space-x-2 px-4 py-2 bg-muted rounded-lg">
            <Icon name="ShieldCheckIcon" size={20} className="text-success" />
            <span className="text-sm font-medium text-foreground">HIPAA Compliant</span>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 bg-muted rounded-lg">
            <Icon name="CheckBadgeIcon" size={20} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Licensed Verification</span>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 bg-muted rounded-lg">
            <Icon name="LockClosedIcon" size={20} className="text-secondary" />
            <span className="text-sm font-medium text-foreground">Secure Platform</span>
          </div>
        </div>
      </div>
    </div>
  );
}