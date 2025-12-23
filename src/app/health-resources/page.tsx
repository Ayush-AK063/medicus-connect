import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HealthResourcesInteractive from './components/HealthResourcesInteractive';

export const metadata: Metadata = {
  title: 'Health Resources - MedicusConnect',
  description: 'Access comprehensive health resources including condition guides, preparation checklists, insurance navigation tools, and wellness content to make informed healthcare decisions.'
};

export default function HealthResourcesPage() {
  const resources = [
  {
    id: 1,
    title: "Complete Guide to Heart Health",
    category: "Condition Guides",
    description: "Comprehensive information about cardiovascular health, prevention strategies, and treatment options for heart conditions.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19c8b52ae-1765801567685.png",
    alt: "Medical professional examining heart health chart with stethoscope on desk",
    readTime: "12 min read",
    downloads: 8547,
    icon: "HeartIcon",
    link: "/health-resources/heart-health"
  },
  {
    id: 2,
    title: "Pre-Surgery Preparation Checklist",
    category: "Preparation Checklists",
    description: "Essential steps and items to prepare before undergoing surgical procedures, including pre-op instructions and recovery planning.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16391f4a8-1766151683028.png",
    alt: "Surgical team in blue scrubs preparing operating room with medical equipment",
    readTime: "8 min read",
    downloads: 12389,
    icon: "ClipboardDocumentCheckIcon",
    link: "/health-resources/surgery-prep"
  },
  {
    id: 3,
    title: "Understanding Your Insurance Coverage",
    category: "Insurance Navigation",
    description: "Detailed guide to understanding health insurance terms, coverage options, and how to maximize your benefits.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_12cdca54c-1764672640847.png",
    alt: "Professional woman in white blazer reviewing insurance documents at modern office desk",
    readTime: "15 min read",
    downloads: 15672,
    icon: "ShieldCheckIcon",
    link: "/health-resources/insurance-guide"
  },
  {
    id: 4,
    title: "Diabetes Management Essentials",
    category: "Condition Guides",
    description: "Complete resource for managing diabetes including diet plans, medication schedules, and blood sugar monitoring techniques.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c7fc6a7f-1764743297281.png",
    alt: "Healthcare provider demonstrating blood glucose meter to patient with diabetes monitoring kit",
    readTime: "10 min read",
    downloads: 9834,
    icon: "BeakerIcon",
    link: "/health-resources/diabetes"
  },
  {
    id: 5,
    title: "Mental Health Wellness Guide",
    category: "Wellness Content",
    description: "Strategies for maintaining mental wellness, stress management techniques, and resources for mental health support.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_11552d387-1764832853014.png",
    alt: "Peaceful woman with closed eyes meditating in serene natural outdoor setting",
    readTime: "11 min read",
    downloads: 11245,
    icon: "SparklesIcon",
    link: "/health-resources/mental-health"
  },
  {
    id: 6,
    title: "Emergency Preparedness Kit",
    category: "Emergency Resources",
    description: "Essential items and medications to keep in your home emergency kit for unexpected health situations.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b712a850-1765197800624.png",
    alt: "Red emergency medical kit with first aid supplies and medications organized on white surface",
    readTime: "6 min read",
    downloads: 7621,
    icon: "ExclamationTriangleIcon",
    link: "/health-resources/emergency-kit"
  },
  {
    id: 7,
    title: "Pregnancy & Prenatal Care",
    category: "Condition Guides",
    description: "Comprehensive guide for expectant mothers covering prenatal care, nutrition, and preparation for childbirth.",
    image: "https://images.unsplash.com/photo-1566780659476-4edea50d785a",
    alt: "Pregnant woman in white dress holding ultrasound image in bright medical office",
    readTime: "14 min read",
    downloads: 13567,
    icon: "UserGroupIcon",
    link: "/health-resources/pregnancy"
  },
  {
    id: 8,
    title: "Medication Safety Guidelines",
    category: "Preparation Checklists",
    description: "Important information about medication interactions, proper storage, and safe administration practices.",
    image: "https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae",
    alt: "Pharmacist in white coat organizing prescription medications on pharmacy shelves",
    readTime: "9 min read",
    downloads: 10892,
    icon: "BeakerIcon",
    link: "/health-resources/medication-safety"
  },
  {
    id: 9,
    title: "Nutrition & Healthy Eating",
    category: "Wellness Content",
    description: "Evidence-based nutrition guidelines, meal planning tips, and dietary recommendations for optimal health.",
    image: "https://images.unsplash.com/photo-1631091877628-9eba5229e8c5",
    alt: "Colorful array of fresh fruits and vegetables arranged on wooden cutting board",
    readTime: "13 min read",
    downloads: 14328,
    icon: "FireIcon",
    link: "/health-resources/nutrition"
  }];


  const categories = [
  { id: "all", name: "All Resources", icon: "RectangleStackIcon", count: 9 },
  { id: "Condition Guides", name: "Condition Guides", icon: "BookOpenIcon", count: 3 },
  { id: "Preparation Checklists", name: "Preparation Checklists", icon: "ClipboardDocumentCheckIcon", count: 2 },
  { id: "Insurance Navigation", name: "Insurance Navigation", icon: "ShieldCheckIcon", count: 1 },
  { id: "Wellness Content", name: "Wellness Content", icon: "SparklesIcon", count: 2 },
  { id: "Emergency Resources", name: "Emergency Resources", icon: "ExclamationTriangleIcon", count: 1 }];


  const tools = [
  {
    id: 1,
    name: "Symptom Checker",
    description: "Assess your symptoms and get facility recommendations based on your condition.",
    icon: "MagnifyingGlassCircleIcon",
    color: "bg-primary"
  },
  {
    id: 2,
    name: "Insurance Compatibility",
    description: "Check which facilities accept your insurance plan and coverage details.",
    icon: "ShieldCheckIcon",
    color: "bg-secondary"
  },
  {
    id: 3,
    name: "Appointment Planner",
    description: "Prepare for your medical appointments with customized checklists and questions.",
    icon: "CalendarDaysIcon",
    color: "bg-accent"
  },
  {
    id: 4,
    name: "Cost Estimator",
    description: "Get estimated costs for common medical procedures and treatments.",
    icon: "CurrencyDollarIcon",
    color: "bg-success"
  }];


  const quickLinks = [
  { id: 1, title: "Find Specialists", icon: "UserGroupIcon", link: "/search-results", color: "bg-primary" },
  { id: 2, title: "Emergency Care", icon: "ExclamationTriangleIcon", link: "/emergency-care-finder", color: "bg-error" },
  { id: 3, title: "View Map", icon: "MapIcon", link: "/interactive-map", color: "bg-secondary" },
  { id: 4, title: "My Dashboard", icon: "ChartBarIcon", link: "/user-dashboard", color: "bg-accent" }];


  const featuredGuide = {
    title: "Understanding Healthcare Quality Metrics",
    description: "Learn how to evaluate medical facilities using key quality indicators, patient safety scores, and accreditation standards. This comprehensive guide helps you make informed decisions about your healthcare providers.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_195a6e902-1764648555298.png",
    alt: "Medical professionals reviewing quality metrics and patient data on digital tablet in modern hospital",
    author: "Dr. Sarah Mitchell",
    date: "December 2025",
    readTime: "18 min read",
    link: "/health-resources/quality-metrics"
  };

  return (
    <>
      <Header />
      <div className="pt-16">
        <HealthResourcesInteractive
          resources={resources}
          categories={categories}
          tools={tools}
          quickLinks={quickLinks}
          featuredGuide={featuredGuide} />

      </div>
    </>);

}