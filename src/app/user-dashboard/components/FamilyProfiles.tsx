import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface FamilyMember {
  id: number;
  name: string;
  relationship: string;
  age: number;
  bloodType: string;
  image: string;
  alt: string;
  upcomingAppointments: number;
  lastCheckup: string;
  primaryDoctor: string;
}

interface FamilyProfilesProps {
  members: FamilyMember[];
  onAddMember: () => void;
  onViewProfile: (id: number) => void;
  onManageHealth: (id: number) => void;
}

const FamilyProfiles = ({ members, onAddMember, onViewProfile, onManageHealth }: FamilyProfilesProps) => {
  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-teal-green/10 rounded-lg">
              <Icon name="UserGroupIcon" size={24} className="text-teal-green" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">Family Profiles</h2>
              <p className="text-sm text-text-secondary mt-0.5">
                Manage healthcare for your loved ones
              </p>
            </div>
          </div>
          <button
            onClick={onAddMember}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200"
          >
            <Icon name="PlusIcon" size={18} />
            <span className="text-sm font-medium hidden sm:inline">Add Member</span>
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map((member) => (
            <div
              key={member.id}
              className="bg-muted rounded-lg border border-border p-4 hover:shadow-card transition-all duration-200"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="relative w-16 h-16 shrink-0 overflow-hidden rounded-full">
                  <AppImage
                    src={member.image}
                    alt={member.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-heading font-bold text-text-primary mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-text-secondary">{member.relationship}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-text-secondary">{member.age} years</span>
                    <span className="text-xs text-text-secondary">•</span>
                    <span className="text-xs font-medium text-error">{member.bloodType}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Upcoming Appointments</span>
                  <span className="font-medium text-text-primary">{member.upcomingAppointments}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Last Checkup</span>
                  <span className="font-medium text-text-primary">{member.lastCheckup}</span>
                </div>
                <div className="flex items-start justify-between text-sm">
                  <span className="text-text-secondary">Primary Doctor</span>
                  <span className="font-medium text-text-primary text-right">{member.primaryDoctor}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onViewProfile(member.id)}
                  className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-card border border-border text-text-primary rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-200"
                >
                  <Icon name="UserIcon" size={16} />
                  <span className="text-sm font-medium">Profile</span>
                </button>
                <button
                  onClick={() => onManageHealth(member.id)}
                  className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors duration-200"
                >
                  <Icon name="HeartIcon" size={16} />
                  <span className="text-sm font-medium">Health</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FamilyProfiles;