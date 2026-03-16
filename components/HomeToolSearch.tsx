'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { tools } from '@/data/tools';

export default function HomeToolSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) {
      return tools.slice(0, 8);
    }

    const query = searchQuery.toLowerCase().trim();
    return tools.filter(tool =>
      tool.name.toLowerCase().includes(query) ||
      tool.shortDescription.toLowerCase().includes(query) ||
      tool.keywords.some(keyword => keyword.toLowerCase().includes(query))
    ).slice(0, 8);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/tools?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/tools');
    }
    setIsDropdownOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isDropdownOpen) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setIsDropdownOpen(true);
        setSelectedIndex(0);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev =>
          prev < filteredTools.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < filteredTools.length) {
          router.push(`/tools/${filteredTools[selectedIndex].slug}`);
          setIsDropdownOpen(false);
        } else {
          handleSearch(e);
        }
        break;
      case 'Escape':
        setIsDropdownOpen(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setIsDropdownOpen(true);
    setSelectedIndex(-1);
  };

  const handleInputFocus = () => {
    setIsFocused(true);
    setIsDropdownOpen(true);
  };

  return (
    <div ref={searchRef} className="relative">
      <form onSubmit={handleSearch} className="mb-6">
        <label className="block text-sm font-semibold mb-3 text-gray-700">
          Search tools
        </label>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={handleInputFocus}
            placeholder="Search tools..."
            className="w-full pl-12 pr-12 py-3.5 border-2 border-orange-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
            autoComplete="off"
          />
          <ChevronDown
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-transform ${
              isDropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </form>

      {isDropdownOpen && filteredTools.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-orange-300 rounded-xl shadow-2xl max-h-96 overflow-y-auto z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2">
            <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {searchQuery ? 'Search Results' : 'Popular Tools'}
            </div>
            {filteredTools.map((tool, index) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                onClick={() => setIsDropdownOpen(false)}
                className={`block px-4 py-3 rounded-lg transition-all ${
                  selectedIndex === index
                    ? 'bg-orange-50 border-2 border-orange-300 shadow-sm'
                    : 'hover:bg-gray-50 border-2 border-transparent'
                }`}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                <div className="font-semibold text-gray-900">{tool.name}</div>
                <div className="text-sm text-gray-600 line-clamp-1 mt-1">
                  {tool.shortDescription}
                </div>
              </Link>
            ))}
          </div>
          {searchQuery && (
            <div className="border-t-2 border-gray-200 p-3 bg-gradient-to-r from-orange-50 to-amber-50">
              <button
                onClick={handleSearch}
                className="w-full text-left px-4 py-2 text-sm text-brand-orange hover:text-brand-orange-hover font-semibold"
              >
                View all results for "{searchQuery}" →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
