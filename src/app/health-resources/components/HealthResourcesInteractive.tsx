'use client';

import { useState, useEffect } from 'react';
import ResourceCard from './ResourceCard';
import CategoryFilter from './CategoryFilter';
import SearchBar from './SearchBar';
import InteractiveTools from './InteractiveTools';
import FeaturedGuide from './FeaturedGuide';
import QuickLinks from './QuickLinks';
import NewsletterSignup from './NewsletterSignup';

interface Resource {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  readTime: string;
  downloads: number;
  icon: string;
  link: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

interface Tool {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
}

interface QuickLink {
  id: number;
  title: string;
  icon: string;
  link: string;
  color: string;
}

interface FeaturedGuide {
  title: string;
  description: string;
  image: string;
  alt: string;
  author: string;
  date: string;
  readTime: string;
  link: string;
}

interface HealthResourcesInteractiveProps {
  resources: Resource[];
  categories: Category[];
  tools: Tool[];
  quickLinks: QuickLink[];
  featuredGuide: FeaturedGuide;
}

export default function HealthResourcesInteractive({
  resources,
  categories,
  tools,
  quickLinks,
  featuredGuide,
}: HealthResourcesInteractiveProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [filteredResources, setFilteredResources] = useState<Resource[]>(resources);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    let filtered = resources;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((resource) => resource.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (resource) =>
          resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resource.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredResources(filtered);
  }, [selectedCategory, searchQuery, resources, isHydrated]);

  const handleCategoryChange = (categoryId: string) => {
    if (!isHydrated) return;
    setSelectedCategory(categoryId);
  };

  const handleSearch = (query: string) => {
    if (!isHydrated) return;
    setSearchQuery(query);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-64 bg-muted rounded-xl" />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1 h-96 bg-muted rounded-xl" />
              <div className="lg:col-span-3 space-y-6">
                <div className="h-12 bg-muted rounded-xl" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="h-96 bg-muted rounded-xl" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <FeaturedGuide guide={featuredGuide} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1 space-y-6">
            <CategoryFilter categories={categories} onCategoryChange={handleCategoryChange} />
            <QuickLinks links={quickLinks} />
          </aside>

          <main className="lg:col-span-3 space-y-8">
            <SearchBar onSearch={handleSearch} />

            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-heading font-bold text-text-primary">
                  {selectedCategory === 'all' ? 'All Resources' : categories.find((c) => c.id === selectedCategory)?.name}
                </h2>
                <span className="text-sm font-mono text-text-secondary">
                  {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'} found
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>

              {filteredResources.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-text-secondary">No resources found matching your criteria.</p>
                </div>
              )}
            </div>

            <InteractiveTools tools={tools} />

            <NewsletterSignup />
          </main>
        </div>
      </div>
    </div>
  );
}