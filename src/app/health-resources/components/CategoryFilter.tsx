'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  onCategoryChange: (categoryId: string) => void;
}

export default function CategoryFilter({ categories, onCategoryChange }: CategoryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategoryChange(categoryId);
  };

  return (
    <div className="bg-card rounded-xl shadow-card p-6 border border-border">
      <h3 className="text-lg font-heading font-bold text-text-primary mb-4 flex items-center space-x-2">
        <Icon name="FunnelIcon" size={20} className="text-primary" />
        <span>Filter by Category</span>
      </h3>

      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
              selectedCategory === category.id
                ? 'bg-primary text-primary-foreground shadow-card'
                : 'bg-muted hover:bg-muted/80 text-text-primary'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Icon
                name={category.icon as any}
                size={20}
                className={selectedCategory === category.id ? 'text-primary-foreground' : 'text-primary'}
              />
              <span className="font-heading font-medium text-sm">{category.name}</span>
            </div>
            <span
              className={`text-xs font-mono px-2 py-1 rounded-full ${
                selectedCategory === category.id
                  ? 'bg-primary-foreground/20 text-primary-foreground'
                  : 'bg-primary/10 text-primary'
              }`}
            >
              {category.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}