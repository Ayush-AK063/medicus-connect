'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Tool {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
}

interface InteractiveToolsProps {
  tools: Tool[];
}

export default function InteractiveTools({ tools }: InteractiveToolsProps) {
  const [selectedTool, setSelectedTool] = useState<number | null>(null);

  return (
    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/20">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="WrenchScrewdriverIcon" size={24} className="text-primary" />
        <h2 className="text-2xl font-heading font-bold text-text-primary">Interactive Tools</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setSelectedTool(tool.id)}
            className={`p-6 rounded-xl transition-all duration-300 text-left ${
              selectedTool === tool.id
                ? 'bg-card shadow-modal border-2 border-primary scale-105'
                : 'bg-card hover:bg-muted border border-border hover:shadow-card'
            }`}
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${tool.color}`}>
              <Icon name={tool.icon as any} size={24} className="text-white" />
            </div>

            <h3 className="text-lg font-heading font-bold text-text-primary mb-2">{tool.name}</h3>
            <p className="text-sm text-text-secondary">{tool.description}</p>

            {selectedTool === tool.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <span className="text-xs font-mono text-primary">Click to launch tool →</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}