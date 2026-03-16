import { getSmartRelatedTools } from '@/data/tools';
import { categories } from '@/data/categories';

interface RelatedToolsProps {
  currentToolSlug: string;
  categorySlug: string;
}

export default function RelatedTools({ currentToolSlug, categorySlug }: RelatedToolsProps) {
  const relatedTools = getSmartRelatedTools(currentToolSlug, 6);

  const currentCategory = categories.find(cat => cat.slug === categorySlug);
  const crossCategoryTools = currentCategory?.relatedCategories
    ? getSmartRelatedTools(currentToolSlug, 12)
        .filter(t => t.categorySlug !== categorySlug)
        .slice(0, 4)
    : [];

  const primaryTools = relatedTools.filter(t => t.categorySlug === categorySlug);
  const crossTools = relatedTools
    .filter(t => t.categorySlug !== categorySlug)
    .concat(crossCategoryTools)
    .filter((t, i, arr) => arr.findIndex(x => x.slug === t.slug) === i)
    .slice(0, 6);

  if (primaryTools.length === 0 && crossTools.length === 0) {
    return null;
  }

  return (
    <>
      {primaryTools.length > 0 && (
        <section className="mt-16 border-t pt-8">
          <h2 className="text-xl font-semibold mb-4">Related Tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {primaryTools.map(tool => (
              <a
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="block p-4 border rounded-lg hover:border-brand-orange hover:shadow-md transition-all duration-200"
              >
                <h3 className="font-medium text-sm mb-1">{tool.name}</h3>
                <p className="text-xs text-gray-600 line-clamp-2">{tool.shortDescription}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {crossTools.length > 0 && (
        <section className="mt-10">
          <h3 className="text-lg font-semibold mb-4">You May Also Find Useful</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {crossTools.map(tool => (
              <li key={tool.slug}>
                <a
                  href={`/tools/${tool.slug}`}
                  className="text-brand-orange hover:text-brand-orange-hover hover:underline"
                >
                  {tool.name}
                </a>
                <span className="text-gray-600 text-sm ml-2">– {tool.shortDescription}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
