'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  icon: string;
  description: string;
  priority: 'critical' | 'high' | 'normal';
}

interface EmergencyContactsProps {
  onCall: (number: string) => void;
}

const EmergencyContacts = ({ onCall }: EmergencyContactsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const contacts: EmergencyContact[] = [
    {
      id: '911',
      name: 'Emergency Services',
      number: '911',
      icon: 'ExclamationTriangleIcon',
      description: 'Life-threatening emergencies',
      priority: 'critical',
    },
    {
      id: 'poison',
      name: 'Poison Control',
      number: '1-800-222-1222',
      icon: 'BeakerIcon',
      description: 'Poisoning & overdose help',
      priority: 'high',
    },
    {
      id: 'suicide',
      name: 'Suicide Prevention',
      number: '988',
      icon: 'HeartIcon',
      description: 'Mental health crisis support',
      priority: 'high',
    },
    {
      id: 'nurse',
      name: 'Nurse Hotline',
      number: '1-800-555-0199',
      icon: 'UserIcon',
      description: 'Medical advice & guidance',
      priority: 'normal',
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'border-error bg-error/5';
      case 'high':
        return 'border-warning bg-warning/5';
      default:
        return 'border-border bg-card';
    }
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg shadow-card border border-border p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-error/10 rounded-full flex items-center justify-center">
            <Icon name="PhoneIcon" size={24} className="text-error" variant="solid" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold text-text-primary">Emergency Contacts</h2>
            <p className="text-sm text-text-secondary">Quick access to critical services</p>
          </div>
        </div>

        <div className="space-y-3">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className={`border-2 rounded-lg p-4 ${getPriorityColor(contact.priority)}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    contact.priority === 'critical' ? 'bg-error/20' : contact.priority === 'high' ? 'bg-warning/20' : 'bg-primary/20'
                  }`}>
                    <Icon
                      name={contact.icon as any}
                      size={20}
                      className={contact.priority === 'critical' ? 'text-error' : contact.priority === 'high' ? 'text-warning' : 'text-primary'}
                      variant="solid"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-text-primary">{contact.name}</h3>
                    <p className="text-sm text-text-secondary">{contact.description}</p>
                  </div>
                </div>
                <button className={`px-4 py-2 rounded-lg font-heading font-semibold text-sm transition-colors duration-200 ${
                  contact.priority === 'critical' ?'bg-error text-error-foreground hover:bg-error/90'
                    : contact.priority === 'high' ?'bg-warning text-warning-foreground hover:bg-warning/90' :'bg-primary text-primary-foreground hover:bg-primary/90'
                }`}>
                  {contact.number}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-card border border-border p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-error/10 rounded-full flex items-center justify-center">
          <Icon name="PhoneIcon" size={24} className="text-error" variant="solid" />
        </div>
        <div>
          <h2 className="text-lg font-heading font-bold text-text-primary">Emergency Contacts</h2>
          <p className="text-sm text-text-secondary">Quick access to critical services</p>
        </div>
      </div>

      <div className="space-y-3">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className={`border-2 rounded-lg p-4 ${getPriorityColor(contact.priority)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  contact.priority === 'critical' ? 'bg-error/20' : contact.priority === 'high' ? 'bg-warning/20' : 'bg-primary/20'
                }`}>
                  <Icon
                    name={contact.icon as any}
                    size={20}
                    className={contact.priority === 'critical' ? 'text-error' : contact.priority === 'high' ? 'text-warning' : 'text-primary'}
                    variant="solid"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-text-primary">{contact.name}</h3>
                  <p className="text-sm text-text-secondary">{contact.description}</p>
                </div>
              </div>
              <button
                onClick={() => onCall(contact.number)}
                className={`px-4 py-2 rounded-lg font-heading font-semibold text-sm transition-colors duration-200 ${
                  contact.priority === 'critical' ?'bg-error text-error-foreground hover:bg-error/90'
                    : contact.priority === 'high' ?'bg-warning text-warning-foreground hover:bg-warning/90' :'bg-primary text-primary-foreground hover:bg-primary/90'
                }`}
              >
                {contact.number}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmergencyContacts;