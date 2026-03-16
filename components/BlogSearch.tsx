'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import BlogCard from '@/components/BlogCard';
import type { BlogPost } from '@/data/blog';

interface BlogSearchProps {
  posts: BlogPost[];
}

export default function BlogSearch({ posts }: BlogSearchProps) {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = query.trim()
    ? posts.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.excerpt.toLowerCase().includes(query.toLowerCase())
      )
    : posts;

  const suggestions = query.trim()
    ? posts
        .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 6)
    : [];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSelect(title: string) {
    setQuery(title);
    setShowSuggestions(false);
    inputRef.current?.blur();
  }

  function handleClear() {
    setQuery('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  }

  return (
    <>
      <div ref={containerRef} className="relative max-w-xl mx-auto mb-10">
        <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm overflow-visible focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-brand-orange/20 transition-all">
          <Search className="w-5 h-5 text-gray-400 ml-4 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => query.trim() && setShowSuggestions(true)}
            placeholder="Search blog posts..."
            className="flex-1 px-3 py-3.5 text-sm bg-transparent outline-none placeholder-gray-400"
            aria-label="Search blog posts"
            autoComplete="off"
          />
          {query && (
            <button
              onClick={handleClear}
              className="mr-3 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <ul className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
            {suggestions.map((post) => {
              const idx = post.title.toLowerCase().indexOf(query.toLowerCase());
              const before = post.title.slice(0, idx);
              const match = post.title.slice(idx, idx + query.length);
              const after = post.title.slice(idx + query.length);
              return (
                <li key={post.slug}>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(post.title);
                    }}
                    className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors flex items-center gap-2 border-b border-gray-100 last:border-0"
                  >
                    <Search className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-700">
                      {before}
                      <span className="font-semibold text-gray-900">{match}</span>
                      {after}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {query.trim() && (
        <p className="text-sm text-gray-500 text-center mb-8">
          {filtered.length === 0
            ? 'No posts found.'
            : `${filtered.length} post${filtered.length === 1 ? '' : 's'} found`}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {filtered.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}
