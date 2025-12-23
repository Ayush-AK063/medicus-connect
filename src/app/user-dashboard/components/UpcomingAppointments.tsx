import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Appointment {
  id: number;
  facilityName: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  type: string;
  status: 'confirmed' | 'pending' | 'completed';
  image: string;
  alt: string;
  address: string;
}

interface UpcomingAppointmentsProps {
  appointments: Appointment[];
  onReschedule: (id: number) => void;
  onCancel: (id: number) => void;
  onViewDetails: (id: number) => void;
}

const UpcomingAppointments = ({
  appointments,
  onReschedule,
  onCancel,
  onViewDetails,
}: UpcomingAppointmentsProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success/10 text-success';
      case 'pending':
        return 'bg-warning/10 text-warning';
      case 'completed':
        return 'bg-muted text-text-secondary';
      default:
        return 'bg-muted text-text-secondary';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="CalendarIcon" size={24} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">
                Upcoming Appointments
              </h2>
              <p className="text-sm text-text-secondary mt-0.5">Your scheduled healthcare visits</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-muted rounded-lg border border-border p-4 hover:shadow-card transition-all duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className="relative w-20 h-20 shrink-0 overflow-hidden rounded-lg">
                  <AppImage
                    src={appointment.image}
                    alt={appointment.alt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-heading font-bold text-text-primary mb-1">
                        {appointment.facilityName}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        Dr. {appointment.doctorName} • {appointment.specialty}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        appointment.status
                      )}`}
                    >
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div className="flex items-center space-x-2 text-text-secondary">
                      <Icon name="CalendarDaysIcon" size={16} />
                      <span className="text-sm">{appointment.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-text-secondary">
                      <Icon name="ClockIcon" size={16} />
                      <span className="text-sm">{appointment.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-text-secondary">
                      <Icon name="VideoCameraIcon" size={16} />
                      <span className="text-sm">{appointment.type}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-text-secondary">
                      <Icon name="MapPinIcon" size={16} />
                      <span className="text-sm line-clamp-1">{appointment.address}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => onViewDetails(appointment.id)}
                      className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 text-sm font-medium"
                    >
                      <Icon name="InformationCircleIcon" size={16} />
                      <span>View Details</span>
                    </button>
                    <button
                      onClick={() => onReschedule(appointment.id)}
                      className="flex items-center space-x-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors duration-200 text-sm font-medium"
                    >
                      <Icon name="ArrowPathIcon" size={16} />
                      <span>Reschedule</span>
                    </button>
                    <button
                      onClick={() => onCancel(appointment.id)}
                      className="flex items-center space-x-2 px-4 py-2 bg-card border border-border text-text-primary rounded-lg hover:bg-error hover:text-error-foreground hover:border-error transition-colors duration-200 text-sm font-medium"
                    >
                      <Icon name="XMarkIcon" size={16} />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UpcomingAppointments;