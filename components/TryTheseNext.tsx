import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Tool } from '@/data/tools';

interface TryTheseNextProps {
  tools: Tool[];
  categoryName?: string;
  categorySlug?: string;
}

export default function TryTheseNext({ tools, categoryName, categorySlug }: TryTheseNextProps) {
  if (tools.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">Related Tools</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {tools.slice(0, 3).map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-all"
          >
            <h3 className="font-semibold text-gray-900 mb-2">{tool.name}</h3>
            <p className="text-sm text-gray-600">{tool.shortDescription}</p>
          </Link>
        ))}
      </div>

      {categoryName && categorySlug && (
        <Link
          href={`/categories/${categorySlug}`}
          className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium"
        >
          View all {categoryName}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
