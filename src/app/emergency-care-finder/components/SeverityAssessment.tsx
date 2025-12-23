'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Symptom {
  id: string;
  label: string;
  severity: 'critical' | 'urgent' | 'moderate';
}

interface SeverityAssessmentProps {
  onAssessmentComplete: (severity: string, recommendation: string) => void;
}

const SeverityAssessment = ({ onAssessmentComplete }: SeverityAssessmentProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const symptoms: Symptom[] = [
    { id: 'chest-pain', label: 'Chest Pain', severity: 'critical' },
    { id: 'difficulty-breathing', label: 'Difficulty Breathing', severity: 'critical' },
    { id: 'severe-bleeding', label: 'Severe Bleeding', severity: 'critical' },
    { id: 'unconscious', label: 'Loss of Consciousness', severity: 'critical' },
    { id: 'stroke-symptoms', label: 'Stroke Symptoms', severity: 'critical' },
    { id: 'high-fever', label: 'High Fever (&gt;103°F)', severity: 'urgent' },
    { id: 'severe-pain', label: 'Severe Pain', severity: 'urgent' },
    { id: 'broken-bone', label: 'Suspected Broken Bone', severity: 'urgent' },
    { id: 'persistent-vomiting', label: 'Persistent Vomiting', severity: 'moderate' },
    { id: 'minor-cuts', label: 'Minor Cuts/Burns', severity: 'moderate' },
  ];

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptomId)
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const assessSeverity = () => {
    const selectedSymptomData = symptoms.filter(s => selectedSymptoms.includes(s.id));
    const hasCritical = selectedSymptomData.some(s => s.severity === 'critical');
    const hasUrgent = selectedSymptomData.some(s => s.severity === 'urgent');

    let severity = 'moderate';
    let recommendation = 'Consider visiting an urgent care facility or scheduling a doctor appointment.';

    if (hasCritical) {
      severity = 'critical';
      recommendation = 'CALL 911 IMMEDIATELY or go to the nearest Emergency Room. This requires immediate medical attention.';
    } else if (hasUrgent) {
      severity = 'urgent';
      recommendation = 'Visit an Emergency Room or Urgent Care facility as soon as possible.';
    }

    onAssessmentComplete(severity, recommendation);
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg shadow-card border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
              <Icon name="ClipboardDocumentCheckIcon" size={24} className="text-warning" />
            </div>
            <div>
              <h2 className="text-lg font-heading font-bold text-text-primary">Emergency Severity Assessment</h2>
              <p className="text-sm text-text-secondary">Help us guide you to the right care</p>
            </div>
          </div>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
            <Icon name="ChevronDownIcon" size={24} className="text-text-secondary" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-card border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
            <Icon name="ClipboardDocumentCheckIcon" size={24} className="text-warning" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold text-text-primary">Emergency Severity Assessment</h2>
            <p className="text-sm text-text-secondary">Help us guide you to the right care</p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
        >
          <Icon
            name={isExpanded ? "ChevronUpIcon" : "ChevronDownIcon"}
            size={24}
            className="text-text-secondary"
          />
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {symptoms.map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => toggleSymptom(symptom.id)}
                className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all duration-200 ${
                  selectedSymptoms.includes(symptom.id)
                    ? symptom.severity === 'critical' ?'border-error bg-error/10'
                      : symptom.severity === 'urgent' ?'border-warning bg-warning/10' :'border-primary bg-primary/10' :'border-border hover:border-muted-foreground'
                }`}
              >
                <span className="text-sm font-medium text-text-primary">{symptom.label}</span>
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                  selectedSymptoms.includes(symptom.id)
                    ? symptom.severity === 'critical' ?'border-error bg-error'
                      : symptom.severity === 'urgent' ?'border-warning bg-warning' :'border-primary bg-primary' :'border-border'
                }`}>
                  {selectedSymptoms.includes(symptom.id) && (
                    <Icon name="CheckIcon" size={14} className="text-white" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {selectedSymptoms.length > 0 && (
            <button
              onClick={assessSeverity}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-heading font-semibold hover:bg-primary/90 transition-colors duration-200"
            >
              Get Recommendation
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SeverityAssessment;