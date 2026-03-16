import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getCategoryBySlug, getRelatedCategories, categories } from '@/data/categories';
import { getToolsByCategory } from '@/data/tools';
import { getTagBySlug } from '@/data/tags';
import { getToolsByTag } from '@/lib/taxonomy';
import { getToolsByCategory as getToolEnginesByCategory } from '@/lib/tools/toolRegistry';
import { generateCollectionPageWithItemListSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/lib/structuredData';
import ToolCard from '@/components/ToolCard';
import CategoryCard from '@/components/CategoryCard';
import PopularTools from '@/components/PopularTools';
import FaqAccordion from '@/components/FaqAccordion';
import SectionHeading from '@/components/SectionHeading';
import InternalLinksBlock from '@/components/InternalLinksBlock';
import Breadcrumb from '@/components/Breadcrumb';
import CategorySEOContent, { getCategoryFAQs } from '@/components/CategorySEOContent';
import AITextToolsContent from '@/components/AITextToolsContent';
import TextToolsContent from '@/components/TextToolsContent';
import SEOToolsContent from '@/components/SEOToolsContent';
import DataToolsContent from '@/components/DataToolsContent';
import CodeToolsContent from '@/components/CodeToolsContent';
import WebToolsContent from '@/components/WebToolsContent';

export const revalidate = 86400;

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  const ogImage = `https://onetoolfix.com/og-${params.slug}.webp`;

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: {
      canonical: `/categories/${params.slug}`,
    },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url: `https://onetoolfix.com/categories/${params.slug}`,
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${category.name} - OneToolFix`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: category.seoTitle,
      description: category.seoDescription,
      images: [ogImage],
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(params.slug);
  const toolEngines = getToolEnginesByCategory(params.slug);
  const relatedCategories = getRelatedCategories(params.slug);
  const toolCount = toolEngines.length > 0 ? toolEngines.length : tools.length;

  const faqs = getCategoryFAQs(params.slug, category.name, toolCount);

  const primaryTagObjects = category.primaryTags
    .map(slug => ({ slug, tag: getTagBySlug(slug) }))
    .filter(t => {
      const count = getToolsByTag(t.slug).length;
      return count > 0;
    });

  const internalLinks = [
    { href: '/tools', text: 'Browse all available tools across categories' },
    { href: '/categories', text: 'Explore other tool categories' },
    ...relatedCategories.slice(0, 3).map(cat => ({
      href: `/categories/${cat.slug}`,
      text: `Discover ${cat.name} for ${cat.shortDescription.toLowerCase()}`
    })),
    { href: '/blog', text: 'Read guides and tutorials on our blog' }
  ];

  const breadcrumbItems = [
    { label: 'Categories', href: '/categories' },
    { label: category.name }
  ];

  const itemListSchema = generateCollectionPageWithItemListSchema(
    category.name,
    category.seoDescription,
    params.slug,
    tools.map(tool => ({
      name: tool.name,
      url: `https://onetoolfix.com/tools/${tool.slug}`,
      description: tool.shortDescription
    }))
  );

  const faqSchema = generateFAQSchema(faqs);
  const breadcrumbSchema = generateBreadcrumbSchema(category.name, `/categories/${params.slug}`, undefined);

  const TagDiscoverySection = () => (
    primaryTagObjects.length > 0 ? (
      <section className="py-12 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Browse by Topic</h2>
            <p className="text-sm text-gray-500">Find tools grouped by the problem they solve</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {primaryTagObjects.map(({ slug, tag }) => {
              const count = getToolsByTag(slug).length;
              const label = tag ? tag.name : slug.replace(/-/g, ' ');
              return (
                <Link
                  key={slug}
                  href={`/tags/${slug}`}
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition-all shadow-sm"
                >
                  <span className="font-medium text-gray-800 group-hover:text-blue-700 text-sm">{label}</span>
                  <span className="text-xs text-gray-400 group-hover:text-blue-500 bg-gray-100 group-hover:bg-blue-100 px-1.5 py-0.5 rounded-full">
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    ) : null
  );

  const PillarCopySection = () => (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What These Tools Solve</h2>
            <p className="text-gray-600 leading-relaxed text-base">{category.pillarCopy.whatThisSolves}</p>

            {category.pillarCopy.whoItsFor.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Who Uses These Tools</h3>
                <ul className="space-y-2">
                  {category.pillarCopy.whoItsFor.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <div className="bg-[#F5F5F7] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Benefits</h3>
              <ul className="space-y-3">
                {category.pillarCopy.keyBenefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {category.subclusters.length > 0 && (
              <div className="mt-6 bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Tool Clusters</h3>
                <ul className="space-y-1.5">
                  {category.subclusters.map((sub, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                      {sub}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {params.slug === 'ai-text-tools' ? (
        <>
          <section className="py-8 md:py-12 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <Breadcrumb items={breadcrumbItems} />
            </div>
          </section>

          <AITextToolsContent />

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <SectionHeading
                title="More AI Text Tools"
                subtitle="Additional tools for cleaning and formatting AI-generated content"
              />
              {tools.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      ) : params.slug === 'text-tools' ? (
        <>
          <section className="py-8 md:py-12 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <Breadcrumb items={breadcrumbItems} />
            </div>
          </section>

          <TextToolsContent />

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <SectionHeading
                title="More Text Formatting Tools"
                subtitle="Additional tools for text manipulation and formatting"
              />
              {tools.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      ) : params.slug === 'seo-tools' ? (
        <>
          <section className="py-8 md:py-12 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <Breadcrumb items={breadcrumbItems} />
            </div>
          </section>

          <SEOToolsContent />

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <SectionHeading
                title="More SEO Tools"
                subtitle="Additional tools for search engine optimization"
              />
              {tools.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      ) : params.slug === 'data-tools' ? (
        <>
          <section className="py-8 md:py-12 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <Breadcrumb items={breadcrumbItems} />
            </div>
          </section>

          <DataToolsContent />

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <SectionHeading
                title="More Data Tools"
                subtitle="Additional tools for data conversion and validation"
              />
              {tools.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      ) : params.slug === 'code-tools' ? (
        <>
          <section className="py-8 md:py-12 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <Breadcrumb items={breadcrumbItems} />
            </div>
          </section>

          <CodeToolsContent />

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <SectionHeading
                title="More Code Tools"
                subtitle="Additional tools for code formatting and validation"
              />
              {tools.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      ) : params.slug === 'web-tools' ? (
        <>
          <section className="py-8 md:py-12 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <Breadcrumb items={breadcrumbItems} />
            </div>
          </section>

          <WebToolsContent />

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
              <SectionHeading
                title="More Web Tools"
                subtitle="Additional utilities for web development and maintenance"
              />
              {tools.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      ) : (
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <Breadcrumb items={breadcrumbItems} />

            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {category.h1}
              </h1>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                {category.shortDescription}
              </p>
            </div>

            {tools.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
                {tools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <TagDiscoverySection />

      <PillarCopySection />

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <CategorySEOContent
            categorySlug={params.slug}
            categoryName={category.name}
            intro={category.intro}
          />

          <div className="mt-12">
            <InternalLinksBlock
              title="Explore More"
              links={internalLinks}
              columns={2}
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <PopularTools
            tools={tools.slice(0, 6)}
            title={`Popular ${category.name}`}
            subtitle={`Most used tools in this category`}
          />
        </div>
      </section>

      {relatedCategories.length > 0 && (
        <section className="py-16 bg-[#F5F5F7]">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <SectionHeading
              title="Explore Related Categories"
              subtitle="Discover other tool categories that complement these utilities"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCategories.map((cat) => (
                <CategoryCard key={cat.slug} category={cat} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <SectionHeading
            title="Frequently Asked Questions"
          />
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-center">
            <p className="text-sm text-blue-900">
              <span className="font-semibold">Looking for a tool we should add?</span>{' '}
              <a href="/contact" className="text-blue-700 underline hover:text-blue-800">
                Contact us
              </a>{' '}
              with your suggestions
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
