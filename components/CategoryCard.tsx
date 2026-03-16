import Link from 'next/link';
import type { Category } from '@/data/categories';
import { getToolsByCategory } from '@/data/tools';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const tools = getToolsByCategory(category.slug);
  const displayTools = tools.slice(0, 3);

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow block"
    >
      <h3 className="text-xl font-semibold mb-3">{category.name}</h3>
      <p className="text-gray-700 text-sm mb-4">{category.shortDescription}</p>

      {displayTools.length > 0 && (
        <ul className="space-y-2">
          {displayTools.map((tool) => (
            <li key={tool.slug} className="text-sm text-gray-600 flex items-start">
              <span className="mr-2 text-brand-orange">✓</span>
              <span>{tool.name}</span>
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
