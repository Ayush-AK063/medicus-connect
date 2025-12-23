'use client';

import { useState } from 'react';
import DashboardStats from './DashboardStats';
import SavedFacilities from './SavedFacilities';
import UpcomingAppointments from './UpcomingAppointments';
import HealthReminders from './HealthReminders';
import FamilyProfiles from './FamilyProfiles';
import RecentActivity from './RecentActivity';
import QuickActions from './QuickActions';

interface DashboardInteractiveProps {
  stats: any[];
  facilities: any[];
  appointments: any[];
  reminders: any[];
  familyMembers: any[];
  activities: any[];
}

const DashboardInteractive = ({
  stats,
  facilities: initialFacilities,
  appointments,
  reminders,
  familyMembers,
  activities,
}: DashboardInteractiveProps) => {
  const [facilities, setFacilities] = useState(initialFacilities);

  const handleRemoveFacility = (id: number) => {
    setFacilities((prev) => prev.filter((facility) => facility.id !== id));
  };

  const handleViewFacilityDetails = (id: number) => {
    console.log('Viewing facility details:', id);
  };

  const handleCallFacility = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleRescheduleAppointment = (id: number) => {
    console.log('Rescheduling appointment:', id);
  };

  const handleCancelAppointment = (id: number) => {
    console.log('Canceling appointment:', id);
  };

  const handleViewAppointmentDetails = (id: number) => {
    console.log('Viewing appointment details:', id);
  };

  const handleAddFamilyMember = () => {
    console.log('Adding family member');
  };

  const handleViewFamilyProfile = (id: number) => {
    console.log('Viewing family profile:', id);
  };

  const handleManageFamilyHealth = (id: number) => {
    console.log('Managing family health:', id);
  };

  const quickActions = [
    {
      id: 1,
      icon: 'MagnifyingGlassIcon',
      label: 'Find Facility',
      description: 'Search nearby healthcare',
      color: 'text-primary',
      bgColor: 'bg-primary/5',
      onClick: () => (window.location.href = '/search-results'),
    },
    {
      id: 2,
      icon: 'CalendarIcon',
      label: 'Book Appointment',
      description: 'Schedule a visit',
      color: 'text-secondary',
      bgColor: 'bg-secondary/5',
      onClick: () => console.log('Book appointment'),
    },
    {
      id: 3,
      icon: 'MapIcon',
      label: 'View Map',
      description: 'Explore locations',
      color: 'text-teal-green',
      bgColor: 'bg-teal-green/5',
      onClick: () => (window.location.href = '/interactive-map'),
    },
    {
      id: 4,
      icon: 'ExclamationTriangleIcon',
      label: 'Emergency',
      description: 'Find urgent care',
      color: 'text-error',
      bgColor: 'bg-error/5',
      onClick: () => (window.location.href = '/emergency-care-finder'),
    },
  ];

  return (
    <div className="space-y-6">
      <DashboardStats stats={stats} />

      <QuickActions actions={quickActions} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <UpcomingAppointments
            appointments={appointments}
            onReschedule={handleRescheduleAppointment}
            onCancel={handleCancelAppointment}
            onViewDetails={handleViewAppointmentDetails}
          />

          <SavedFacilities
            facilities={facilities}
            onRemove={handleRemoveFacility}
            onViewDetails={handleViewFacilityDetails}
            onCall={handleCallFacility}
          />
        </div>

        <div className="space-y-6">
          <HealthReminders reminders={reminders} />
          <RecentActivity activities={activities} />
        </div>
      </div>

      <FamilyProfiles
        members={familyMembers}
        onAddMember={handleAddFamilyMember}
        onViewProfile={handleViewFamilyProfile}
        onManageHealth={handleManageFamilyHealth}
      />
    </div>
  );
};

export default DashboardInteractive;