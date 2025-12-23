import Icon from '@/components/ui/AppIcon';

interface QuickAction {
  id: number;
  icon: string;
  label: string;
  description: string;
  color: string;
  bgColor: string;
  onClick: () => void;
}

interface QuickActionsProps {
  actions: QuickAction[];
}

const QuickActions = ({ actions }: QuickActionsProps) => {
  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent/10 rounded-lg">
            <Icon name="BoltIcon" size={24} className="text-accent" />
          </div>
          <div>
            <h2 className="text-xl font-heading font-bold text-text-primary">Quick Actions</h2>
            <p className="text-sm text-text-secondary mt-0.5">Common tasks at your fingertips</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={action.onClick}
              className={`${action.bgColor} rounded-lg p-4 text-left hover:shadow-card transition-all duration-200 border border-transparent hover:border-${action.color.replace('text-', 'border-')}`}
            >
              <div className={`w-12 h-12 rounded-lg ${action.color.replace('text-', 'bg-')}/10 flex items-center justify-center mb-3`}>
                <Icon name={action.icon as any} size={24} className={action.color} />
              </div>
              <h3 className="text-sm font-heading font-bold text-text-primary mb-1">
                {action.label}
              </h3>
              <p className="text-xs text-text-secondary">{action.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;