import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import DashboardInteractive from './components/DashboardInteractive';

export const metadata: Metadata = {
  title: 'User Dashboard - MedicusConnect',
  description:
  'Manage your healthcare journey with saved facilities, upcoming appointments, health reminders, and family profiles in one centralized dashboard.'
};

export default function UserDashboardPage() {
  const stats = [
  {
    icon: 'BookmarkIcon',
    label: 'Saved Facilities',
    value: '12',
    trend: '+3 this month',
    trendUp: true
  },
  {
    icon: 'CalendarIcon',
    label: 'Upcoming Appointments',
    value: '5',
    trend: '2 this week',
    trendUp: true
  },
  {
    icon: 'BellAlertIcon',
    label: 'Active Reminders',
    value: '8',
    trend: '3 due soon',
    trendUp: false
  },
  {
    icon: 'UserGroupIcon',
    label: 'Family Members',
    value: '4',
    trend: 'All profiles active',
    trendUp: true
  }];


  const savedFacilities = [
  {
    id: 1,
    name: 'City General Hospital',
    type: 'Multi-Specialty Hospital',
    address: '123 Medical Center Drive, Downtown District',
    distance: '2.3 miles',
    rating: 4.8,
    reviewCount: 1247,
    image: "https://images.unsplash.com/photo-1656932867014-1f86699fc7c4",
    alt: 'Modern hospital building exterior with glass facade and emergency entrance',
    isOpen: true,
    phone: '+1-555-0123',
    specialties: ['Emergency Care', 'Cardiology', 'Pediatrics']
  },
  {
    id: 2,
    name: 'Wellness Family Clinic',
    type: 'Primary Care Clinic',
    address: '456 Health Street, Suburban Area',
    distance: '1.8 miles',
    rating: 4.6,
    reviewCount: 892,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1464f4079-1765653642859.png",
    alt: 'Clean modern clinic waiting room with comfortable seating and natural lighting',
    isOpen: true,
    phone: '+1-555-0124',
    specialties: ['Family Medicine', 'Preventive Care', 'Vaccinations']
  },
  {
    id: 3,
    name: 'Advanced Dental Care',
    type: 'Dental Clinic',
    address: '789 Smile Avenue, Medical Plaza',
    distance: '3.1 miles',
    rating: 4.9,
    reviewCount: 654,
    image: "https://images.unsplash.com/photo-1624569543505-3138a98d39a8",
    alt: 'Professional dental clinic interior with modern equipment and treatment chairs',
    isOpen: false,
    phone: '+1-555-0125',
    specialties: ['General Dentistry', 'Orthodontics', 'Cosmetic']
  },
  {
    id: 4,
    name: 'Pediatric Care Center',
    type: 'Pediatric Clinic',
    address: '321 Children\'s Way, Family District',
    distance: '2.7 miles',
    rating: 4.7,
    reviewCount: 1089,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_12cbb5745-1765737640335.png",
    alt: 'Colorful pediatric clinic waiting area with toys and child-friendly decor',
    isOpen: true,
    phone: '+1-555-0126',
    specialties: ['Pediatrics', 'Immunizations', 'Child Development']
  }];


  const upcomingAppointments = [
  {
    id: 1,
    facilityName: 'City General Hospital',
    doctorName: 'Sarah Johnson',
    specialty: 'Cardiology',
    date: 'December 28, 2025',
    time: '10:00 AM',
    type: 'In-Person Visit',
    status: 'confirmed' as const,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_12eaddb30-1766190592123.png",
    alt: 'Professional female cardiologist in white coat with stethoscope in modern hospital',
    address: '123 Medical Center Drive, Downtown'
  },
  {
    id: 2,
    facilityName: 'Wellness Family Clinic',
    doctorName: 'Michael Chen',
    specialty: 'Family Medicine',
    date: 'January 5, 2026',
    time: '2:30 PM',
    type: 'Telehealth',
    status: 'confirmed' as const,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14f7a8d49-1763294480396.png",
    alt: 'Asian male doctor in blue scrubs smiling at camera in clinic setting',
    address: '456 Health Street, Suburban Area'
  },
  {
    id: 3,
    facilityName: 'Advanced Dental Care',
    doctorName: 'Emily Rodriguez',
    specialty: 'General Dentistry',
    date: 'January 12, 2026',
    time: '9:00 AM',
    type: 'In-Person Visit',
    status: 'pending' as const,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fabc3dc2-1763294727526.png",
    alt: 'Hispanic female dentist in medical scrubs with dental tools in modern clinic',
    address: '789 Smile Avenue, Medical Plaza'
  }];


  const healthReminders = [
  {
    id: 1,
    title: 'Annual Physical Checkup',
    description: 'Schedule your yearly comprehensive health examination',
    dueDate: 'January 15, 2026',
    priority: 'high' as const,
    category: 'Checkup',
    completed: false
  },
  {
    id: 2,
    title: 'Flu Vaccination',
    description: 'Get your annual flu shot for the season',
    dueDate: 'December 30, 2025',
    priority: 'medium' as const,
    category: 'Vaccination',
    completed: false
  },
  {
    id: 3,
    title: 'Blood Pressure Medication Refill',
    description: 'Refill prescription before running out',
    dueDate: 'December 25, 2025',
    priority: 'high' as const,
    category: 'Medication',
    completed: false
  },
  {
    id: 4,
    title: 'Dental Cleaning',
    description: 'Six-month routine dental cleaning and examination',
    dueDate: 'January 20, 2026',
    priority: 'low' as const,
    category: 'Appointment',
    completed: true
  },
  {
    id: 5,
    title: 'Eye Examination',
    description: 'Annual vision check and prescription update',
    dueDate: 'February 1, 2026',
    priority: 'medium' as const,
    category: 'Checkup',
    completed: false
  }];


  const familyMembers = [
  {
    id: 1,
    name: 'John Smith',
    relationship: 'Self',
    age: 42,
    bloodType: 'O+',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17200e42a-1763291774181.png",
    alt: 'Professional headshot of middle-aged man with short brown hair in business casual attire',
    upcomingAppointments: 3,
    lastCheckup: 'Nov 15, 2025',
    primaryDoctor: 'Dr. Sarah Johnson'
  },
  {
    id: 2,
    name: 'Emma Smith',
    relationship: 'Spouse',
    age: 39,
    bloodType: 'A+',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1baa94559-1765797114262.png",
    alt: 'Smiling woman with long blonde hair wearing casual blue sweater outdoors',
    upcomingAppointments: 2,
    lastCheckup: 'Dec 1, 2025',
    primaryDoctor: 'Dr. Michael Chen'
  },
  {
    id: 3,
    name: 'Oliver Smith',
    relationship: 'Son',
    age: 12,
    bloodType: 'O+',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_118e38527-1764658796174.png",
    alt: 'Young boy with short dark hair smiling at camera in casual t-shirt',
    upcomingAppointments: 1,
    lastCheckup: 'Oct 20, 2025',
    primaryDoctor: 'Dr. Lisa Park'
  },
  {
    id: 4,
    name: 'Sophia Smith',
    relationship: 'Daughter',
    age: 8,
    bloodType: 'A+',
    image: "https://images.unsplash.com/photo-1609434964491-093c109f1d3a",
    alt: 'Young girl with curly brown hair wearing pink dress smiling cheerfully',
    upcomingAppointments: 1,
    lastCheckup: 'Nov 5, 2025',
    primaryDoctor: 'Dr. Lisa Park'
  }];


  const recentActivities = [
  {
    id: 1,
    type: 'appointment' as const,
    title: 'Appointment Confirmed',
    description: 'Cardiology consultation scheduled with Dr. Sarah Johnson',
    timestamp: '2 hours ago',
    facilityName: 'City General Hospital'
  },
  {
    id: 2,
    type: 'save' as const,
    title: 'Facility Saved',
    description: 'Added Pediatric Care Center to your saved facilities',
    timestamp: '5 hours ago',
    facilityName: 'Pediatric Care Center'
  },
  {
    id: 3,
    type: 'review' as const,
    title: 'Review Submitted',
    description: 'You rated Wellness Family Clinic 5 stars',
    timestamp: '1 day ago',
    facilityName: 'Wellness Family Clinic'
  },
  {
    id: 4,
    type: 'search' as const,
    title: 'Facility Search',
    description: 'Searched for dental clinics near your location',
    timestamp: '2 days ago'
  },
  {
    id: 5,
    type: 'appointment' as const,
    title: 'Appointment Completed',
    description: 'Completed annual checkup with Dr. Michael Chen',
    timestamp: '3 days ago',
    facilityName: 'Wellness Family Clinic'
  }];


  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-12">
        <div className="w-full px-4 lg:px-6">
          <div className="mb-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-2">
                  Welcome Back, John
                </h1>
                <p className="text-base text-text-secondary">
                  Manage your healthcare journey and family wellness in one place
                </p>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 bg-success/10 rounded-lg">
                <div className="w-2 h-2 bg-success rounded-full animate-breathing" />
                <span className="text-sm font-mono font-medium text-success">
                  All Systems Active
                </span>
              </div>
            </div>
          </div>

          <DashboardInteractive
            stats={stats}
            facilities={savedFacilities}
            appointments={upcomingAppointments}
            reminders={healthReminders}
            familyMembers={familyMembers}
            activities={recentActivities} />

        </div>
      </main>
    </div>);

}