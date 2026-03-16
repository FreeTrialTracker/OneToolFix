import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { tags, getTagBySlug, getRelatedTagObjects } from '@/data/tags';
import { getToolsByTag, getRelatedCategoriesForTag } from '@/lib/taxonomy';
import { generateItemListSchema, generateBreadcrumbSchema } from '@/lib/structuredData';
import Breadcrumb from '@/components/Breadcrumb';
import ToolCard from '@/components/ToolCard';
import SectionHeading from '@/components/SectionHeading';
import CategoryCard from '@/components/CategoryCard';
import TagBadges from '@/components/TagBadges';

export const revalidate = 86400;

interface TagPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return tags.map((tag) => ({
    slug: tag.slug,
  }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const tag = getTagBySlug(params.slug);

  if (!tag) {
    return { title: 'Tag Not Found' };
  }

  return {
    title: tag.seoTitle,
    description: tag.seoDescription,
    alternates: {
      canonical: `/tags/${params.slug}`,
    },
    openGraph: {
      title: tag.seoTitle,
      description: tag.seoDescription,
      url: `https://onetoolfix.com/tags/${params.slug}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: tag.seoTitle,
      description: tag.seoDescription,
    },
  };
}

export default function TagPage({ params }: TagPageProps) {
  const tag = getTagBySlug(params.slug);

  if (!tag) {
    notFound();
  }

  const tagTools = getToolsByTag(params.slug);

  if (tagTools.length === 0) {
    notFound();
  }

  const relatedCategories = getRelatedCategoriesForTag(params.slug);
  const relatedTagObjects = getRelatedTagObjects(tag.relatedTags).filter(t => {
    return getToolsByTag(t.slug).length > 0;
  });

  const breadcrumbItems = [
    { label: 'Tools', href: '/tools' },
    { label: tag.name }
  ];

  const itemListSchema = generateItemListSchema(
    `${tag.name} Tools`,
    tag.seoDescription,
    `https://onetoolfix.com/tags/${params.slug}`,
    tagTools.map(tool => ({
      name: tool.name,
      url: `https://onetoolfix.com/tools/${tool.slug}`,
      description: tool.shortDescription
    }))
  );

  const breadcrumbSchema = generateBreadcrumbSchema(tag.name, `/tags/${params.slug}`, undefined);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="py-12 md:py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <Breadcrumb items={breadcrumbItems} />

          <div className="mt-6 max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium">
                {tagTools.length} {tagTools.length === 1 ? 'tool' : 'tools'}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              {tag.h1}
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              {tag.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <SectionHeading
            title={`All ${tag.name} Tools`}
            subtitle={`${tagTools.length} free tools for ${tag.description.toLowerCase()}`}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tagTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {relatedTagObjects.length > 0 && (
        <section className="py-16 bg-[#F5F5F7]">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <SectionHeading
              title="Browse Related Topics"
              subtitle="Explore tools by closely related tags"
            />
            <div className="flex flex-wrap gap-3">
              {relatedTagObjects.map((relatedTag) => {
                const count = getToolsByTag(relatedTag.slug).length;
                return (
                  <Link
                    key={relatedTag.slug}
                    href={`/tags/${relatedTag.slug}`}
                    className="group flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition-all"
                  >
                    <span className="font-medium text-gray-800 group-hover:text-blue-700 text-sm">
                      {relatedTag.name}
                    </span>
                    <span className="text-xs text-gray-400 group-hover:text-blue-500">
                      {count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {relatedCategories.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <SectionHeading
              title="Related Tool Categories"
              subtitle="Browse the full categories that include these tools"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCategories.map((cat) => (
                <CategoryCard key={cat.slug} category={cat} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">About These Tools</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{tag.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/tools" className="text-sm text-blue-700 hover:underline font-medium">
                Browse all tools
              </Link>
              <span className="text-gray-300">|</span>
              <Link href="/categories" className="text-sm text-blue-700 hover:underline font-medium">
                Explore categories
              </Link>
              {relatedTagObjects.slice(0, 3).map(t => (
                <span key={t.slug} className="text-gray-300 contents">
                  <span>|</span>
                  <Link href={`/tags/${t.slug}`} className="text-sm text-blue-700 hover:underline font-medium">
                    {t.name} tools
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
