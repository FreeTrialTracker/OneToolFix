import Link from 'next/link';
import { getTagBySlug } from '@/data/tags';

interface TagBadgesProps {
  tags: string[];
  size?: 'sm' | 'md';
  showAll?: boolean;
  maxVisible?: number;
}

export default function TagBadges({ tags, size = 'sm', showAll = false, maxVisible = 6 }: TagBadgesProps) {
  const visibleTags = showAll ? tags : tags.slice(0, maxVisible);

  return (
    <div className="flex flex-wrap gap-1.5">
      {visibleTags.map((tagSlug) => {
        const tagDef = getTagBySlug(tagSlug);
        const label = tagDef ? tagDef.name : tagSlug.replace(/-/g, ' ');
        const hasPage = !!tagDef;

        if (hasPage) {
          return (
            <Link
              key={tagSlug}
              href={`/tags/${tagSlug}`}
              className={`inline-flex items-center rounded-full border border-gray-200 bg-gray-50 text-gray-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-colors ${
                size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
              }`}
            >
              {label}
            </Link>
          );
        }

        return (
          <span
            key={tagSlug}
            className={`inline-flex items-center rounded-full border border-gray-200 bg-gray-50 text-gray-500 ${
              size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
            }`}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}
