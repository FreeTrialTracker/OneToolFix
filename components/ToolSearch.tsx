'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import ToolCard from '@/components/ToolCard';
import EmptyState from '@/components/EmptyState';
import type { Tool } from '@/data/tools';

interface ToolSearchProps {
  tools: Tool[];
  initialQuery?: string;
  selectedCategory?: string;
}

export default function ToolSearch({ tools, initialQuery = '', selectedCategory = 'all' }: ToolSearchProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState(selectedCategory);

  const categories = [
    { slug: 'all', name: 'All' },
    { slug: 'text-tools', name: 'Text Tools' },
    { slug: 'seo-tools', name: 'SEO Tools' },
    { slug: 'data-tools', name: 'Data Tools' },
    { slug: 'code-tools', name: 'Code Tools' },
    { slug: 'web-tools', name: 'Web Tools' },
    { slug: 'ai-text-tools', name: 'AI Text Tools' }
  ];

  const filteredTools = useMemo(() => {
    let filtered = tools;

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(tool => tool.categorySlug === categoryFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(tool =>
        tool.name.toLowerCase().includes(query) ||
        tool.shortDescription.toLowerCase().includes(query) ||
        tool.intro.toLowerCase().includes(query) ||
        (tool.keywords && tool.keywords.some(keyword => keyword.toLowerCase().includes(query)))
      );
    }

    return filtered;
  }, [tools, searchQuery, categoryFilter]);

  return (
    <div>
      <div className="mb-8">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools..."
            className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
          />
        </div>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setCategoryFilter(cat.slug)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                categoryFilter === cat.slug
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-orange-300 hover:bg-orange-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No tools found"
          description={
            searchQuery
              ? `No tools match "${searchQuery}". Try browsing by category or searching with different keywords.`
              : "No tools available in this category."
          }
          actionText="Browse Text Tools"
          actionHref="/categories/text-tools"
          secondaryActionText="View All Categories"
          secondaryActionHref="/categories"
        />
      )}
    </div>
  );
}
