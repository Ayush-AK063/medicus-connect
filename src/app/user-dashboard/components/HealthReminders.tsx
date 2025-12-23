'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Reminder {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  completed: boolean;
}

interface HealthRemindersProps {
  reminders: Reminder[];
}

const HealthReminders = ({ reminders: initialReminders }: HealthRemindersProps) => {
  const [reminders, setReminders] = useState(initialReminders);

  const toggleComplete = (id: number) => {
    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id ? { ...reminder, completed: !reminder.completed } : reminder
      )
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-error/10 text-error border-error/20';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'low':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-muted text-text-secondary border-border';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'medication':
        return 'BeakerIcon';
      case 'appointment':
        return 'CalendarIcon';
      case 'checkup':
        return 'ClipboardDocumentCheckIcon';
      case 'vaccination':
        return 'ShieldCheckIcon';
      default:
        return 'BellIcon';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Icon name="BellAlertIcon" size={24} className="text-accent" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">Health Reminders</h2>
              <p className="text-sm text-text-secondary mt-0.5">Stay on top of your healthcare</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
            {reminders.filter((r) => !r.completed).length} Active
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`bg-muted rounded-lg border p-4 transition-all duration-200 ${
                reminder.completed ? 'opacity-60' : 'hover:shadow-card'
              }`}
            >
              <div className="flex items-start space-x-4">
                <button
                  onClick={() => toggleComplete(reminder.id)}
                  className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    reminder.completed
                      ? 'bg-success border-success' :'border-border hover:border-primary'
                  }`}
                  aria-label={reminder.completed ? 'Mark as incomplete' : 'Mark as complete'}
                >
                  {reminder.completed && <Icon name="CheckIcon" size={16} className="text-white" />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3
                        className={`text-base font-heading font-bold mb-1 ${
                          reminder.completed
                            ? 'text-text-secondary line-through' :'text-text-primary'
                        }`}
                      >
                        {reminder.title}
                      </h3>
                      <p className="text-sm text-text-secondary">{reminder.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <div className="flex items-center space-x-1 text-text-secondary">
                      <Icon name="CalendarIcon" size={14} />
                      <span className="text-xs">{reminder.dueDate}</span>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(
                        reminder.priority
                      )}`}
                    >
                      {reminder.priority.charAt(0).toUpperCase() + reminder.priority.slice(1)}{' '}
                      Priority
                    </span>
                    <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                      <Icon name={getCategoryIcon(reminder.category) as any} size={14} />
                      <span>{reminder.category}</span>
                    </div>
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

export default HealthReminders;