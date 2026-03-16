import Link from 'next/link';
import type { Tool } from '@/data/tools';
import { getCategoryBySlug } from '@/data/categories';

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const category = getCategoryBySlug(tool.categorySlug);

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="bg-white border border-gray-200 hover:border-orange-300 rounded-xl p-5 hover:shadow-lg transition-all block"
    >
      {category && (
        <div className="text-xs font-semibold text-brand-orange mb-2">{category.name}</div>
      )}
      <h3 className="text-lg font-semibold mb-2">{tool.name}</h3>
      <p className="text-sm text-gray-700">{tool.shortDescription}</p>
    </Link>
  );
}
