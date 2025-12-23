'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ChecklistItem {
  id: string;
  text: string;
  category: 'medical' | 'documents' | 'contacts';
}

const EmergencyPreparedness = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const checklistItems: ChecklistItem[] = [
    { id: 'insurance', text: 'Insurance card & policy number', category: 'documents' },
    { id: 'id', text: 'Government-issued ID', category: 'documents' },
    { id: 'medications', text: 'List of current medications', category: 'medical' },
    { id: 'allergies', text: 'Known allergies documented', category: 'medical' },
    { id: 'medical-history', text: 'Recent medical history notes', category: 'medical' },
    { id: 'emergency-contact', text: 'Emergency contact information', category: 'contacts' },
    { id: 'primary-doctor', text: 'Primary care physician details', category: 'contacts' },
    { id: 'pharmacy', text: 'Preferred pharmacy information', category: 'contacts' },
  ];

  const toggleItem = (itemId: string) => {
    setCheckedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'medical':
        return 'HeartIcon';
      case 'documents':
        return 'DocumentTextIcon';
      case 'contacts':
        return 'UserGroupIcon';
      default:
        return 'CheckCircleIcon';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'medical':
        return 'text-error';
      case 'documents':
        return 'text-warning';
      case 'contacts':
        return 'text-primary';
      default:
        return 'text-text-secondary';
    }
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg shadow-card border border-border p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="ClipboardDocumentListIcon" size={24} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold text-text-primary">Emergency Preparedness</h2>
            <p className="text-sm text-text-secondary">Essential items checklist</p>
          </div>
        </div>

        <div className="space-y-2">
          {checklistItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors duration-200"
            >
              <div className="w-5 h-5 rounded border-2 border-border flex items-center justify-center shrink-0" />
              <Icon
                name={getCategoryIcon(item.category) as any}
                size={18}
                className={`${getCategoryColor(item.category)} shrink-0`}
              />
              <span className="text-sm text-text-primary">{item.text}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="InformationCircleIcon" size={20} className="text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-text-secondary">
              Having these items ready can significantly reduce wait times and ensure proper care during emergencies.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-card border border-border p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          <Icon name="ClipboardDocumentListIcon" size={24} className="text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-heading font-bold text-text-primary">Emergency Preparedness</h2>
          <p className="text-sm text-text-secondary">Essential items checklist</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-heading font-bold text-primary">{checkedItems.length}/{checklistItems.length}</p>
          <p className="text-xs text-text-secondary">Complete</p>
        </div>
      </div>

      <div className="space-y-2">
        {checklistItems.map((item) => (
          <button
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
              checkedItems.includes(item.id)
                ? 'border-success bg-success' :'border-border'
            }`}>
              {checkedItems.includes(item.id) && (
                <Icon name="CheckIcon" size={14} className="text-white" />
              )}
            </div>
            <Icon
              name={getCategoryIcon(item.category) as any}
              size={18}
              className={`${getCategoryColor(item.category)} shrink-0`}
            />
            <span className={`text-sm text-left ${
              checkedItems.includes(item.id) ? 'text-text-secondary line-through' : 'text-text-primary'
            }`}>
              {item.text}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="InformationCircleIcon" size={20} className="text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-text-secondary">
            Having these items ready can significantly reduce wait times and ensure proper care during emergencies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmergencyPreparedness;