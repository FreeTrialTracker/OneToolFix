import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getToolBySlug, getRelatedTools, getSmartRelatedTools, tools } from '@/data/tools';
import { getCategoryBySlug } from '@/data/categories';
import { getToolBySlug as getToolEngine } from '@/lib/tools/toolRegistry';
import { generateWebApplicationSchema, generateWebPageSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/lib/structuredData';
import { getRelatedBlogPosts } from '@/lib/contextualLinks';
import RelatedTools from '@/components/RelatedTools';
import FaqAccordion from '@/components/FaqAccordion';
import SectionHeading from '@/components/SectionHeading';
import InternalLinksBlock from '@/components/InternalLinksBlock';
import ToolRunner from '@/components/ToolRunner';
import Breadcrumb from '@/components/Breadcrumb';
import TryTheseNext from '@/components/TryTheseNext';
import TagBadges from '@/components/TagBadges';
import ToolSEOContent from '@/components/ToolSEOContent';
import LongTailSEOContent from '@/components/LongTailSEOContent';
import TextToolSEOContent from '@/components/seo/TextToolSEOContent';
import DataToolSEOContent from '@/components/seo/DataToolSEOContent';
import CodeToolSEOContent from '@/components/seo/CodeToolSEOContent';
import AITextToolsSEO from '@/components/seo/AITextToolsSEO';
import SEOToolsSEO from '@/components/seo/SEOToolsSEO';

type CategorySEOProps = { toolSlug: string; toolName: string };

const categorySEOMap: Record<string, React.ComponentType<CategorySEOProps>> = {
  'text-tools': TextToolSEOContent,
  'data-tools': DataToolSEOContent,
  'code-tools': CodeToolSEOContent,
  'ai-text-tools': ({ toolSlug }) => <AITextToolsSEO slug={toolSlug} />,
  'seo-tools': ({ toolSlug }) => <SEOToolsSEO slug={toolSlug} />,
};

export const revalidate = 86400;

interface ToolPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    return {
      title: 'Tool Not Found',
    };
  }

  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    keywords: tool.keywords,
    alternates: {
      canonical: `/tools/${params.slug}`,
    },
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
      url: `https://onetoolfix.com/tools/${params.slug}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.seoTitle,
      description: tool.seoDescription,
    },
  };
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    notFound();
  }

  const isLongTail = !!tool.longTailData;
  const renderSlug = isLongTail ? tool.longTailData!.mainToolSlug : params.slug;

  const category = getCategoryBySlug(tool.categorySlug);
  const relatedTools = getSmartRelatedTools(params.slug, 6);
  const toolEngine = getToolEngine(renderSlug);
  const relatedBlogPosts = getRelatedBlogPosts(params.slug);

  const faqs = [
    {
      question: `What does the ${tool.name} do?`,
      answer: tool.intro
    },
    {
      question: `Is the ${tool.name} free to use?`,
      answer: `Yes, the ${tool.name} is completely free to use without registration, usage limits, or hidden fees. Simply access the tool and start using it immediately.`
    },
    {
      question: `Do I need to create an account?`,
      answer: `No account is required to use the ${tool.name}. The tool works immediately without any signup process.`
    },
    {
      question: `Is my data safe when using this tool?`,
      answer: `Yes, all processing happens entirely in your browser. Your data never leaves your device, ensuring complete privacy and security.`
    },
    {
      question: `Can I use this tool on mobile devices?`,
      answer: `Yes, the ${tool.name} is fully responsive and works on smartphones, tablets, and desktop computers. The interface adapts to your screen size.`
    },
    {
      question: `Are there any file size or usage limits?`,
      answer: `Since processing happens in your browser, limits depend on your device capabilities rather than server restrictions. Most common use cases work without issues on modern devices.`
    }
  ];

  const internalLinks = [
    ...(category ? [{ href: `/categories/${category.slug}`, text: `Browse all ${category.name}` }] : []),
    { href: '/tools', text: 'View all available tools' },
    { href: '/categories', text: 'Explore tool categories' },
    ...relatedTools.slice(0, 3).map(t => ({
      href: `/tools/${t.slug}`,
      text: `${t.name} — ${t.shortDescription}`
    })),
    { href: '/blog', text: 'Read guides and tutorials' },
    ...relatedBlogPosts.slice(0, 2).map(p => ({
      href: `/blog/${p.slug}`,
      text: p.title
    }))
  ];

  const longTailInternalLinks = isLongTail ? [
    { href: `/tools/${tool.longTailData!.mainToolSlug}`, text: `Use the main ${tool.longTailData!.mainToolName} tool` },
    ...(category ? [{ href: `/categories/${category.slug}`, text: `Browse all ${category.name}` }] : []),
    ...relatedTools.slice(0, 3).map(t => ({
      href: `/tools/${t.slug}`,
      text: t.name
    })),
    { href: '/tools', text: 'View all available tools' }
  ] : [];

  const breadcrumbItems = [
    { label: 'Tools', href: '/tools' },
    ...(category ? [{ label: category.name, href: `/categories/${category.slug}` }] : []),
    { label: tool.name }
  ];

  const webApplicationSchema = generateWebApplicationSchema(tool.name, params.slug, tool.shortDescription);
  const webPageSchema = generateWebPageSchema(tool.name, params.slug, tool.shortDescription);
  const faqSchema = generateFAQSchema(faqs);
  const breadcrumbSchema = generateBreadcrumbSchema(tool.name, params.slug, category ? { name: category.name, slug: category.slug } : undefined);

  if (isLongTail) {
    return (
      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
            <Breadcrumb items={breadcrumbItems} />

            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {tool.h1}
              </h1>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                {tool.intro}
              </p>
              {tool.tags.length > 0 && (
                <div className="flex justify-center mt-4">
                  <TagBadges tags={tool.tags} size="sm" />
                </div>
              )}
            </div>

            <ToolRunner slug={renderSlug} />
          </div>
        </section>

        <section className="py-16 bg-[#F5F5F7]">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <LongTailSEOContent
              h1={tool.h1}
              intro={tool.intro}
              whatItDoes={tool.longTailData!.whatItDoes}
              howToUse={tool.longTailData!.howToUse}
              example={tool.longTailData!.example}
              whyUseful={tool.longTailData!.whyUseful}
              mainToolName={tool.longTailData!.mainToolName}
              mainToolSlug={tool.longTailData!.mainToolSlug}
            />

            <div className="mt-12">
              <InternalLinksBlock
                title="Related Tools"
                links={longTailInternalLinks}
                columns={2}
              />
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
            <SectionHeading title="Frequently Asked Questions" />
            <FaqAccordion items={faqs} />
            <RelatedTools currentToolSlug={renderSlug} categorySlug={tool.categorySlug} />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <Breadcrumb items={breadcrumbItems} />

          {tool.tags.length > 0 && (
            <div className="mb-6 mt-2">
              <TagBadges tags={tool.tags} size="sm" />
            </div>
          )}

          {toolEngine ? (
            <ToolRunner slug={params.slug} />
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 shadow-md p-6 md:p-8">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                {tool.name}
              </h1>
              <p className="text-gray-600 mb-6">{tool.intro}</p>

              <div className="flex items-center gap-2 mb-6 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 text-sm text-blue-900 flex-wrap">
                  <span className="font-medium">Runs in your browser</span>
                  <span className="text-blue-700">•</span>
                  <span>No signup required</span>
                  <span className="text-blue-700">•</span>
                  <span>Fast copy-and-paste workflow</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Input</label>
                  <textarea
                    className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-sm"
                    placeholder="Enter your content here..."
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Output</label>
                  <textarea
                    className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-sm"
                    placeholder="Results will appear here..."
                    disabled
                    readOnly
                  />
                </div>
              </div>

              <button
                className="w-full bg-brand-orange text-white font-semibold py-4 rounded-lg opacity-50 cursor-not-allowed"
                disabled
              >
                Run Tool
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          {(() => {
            const CategorySEO = categorySEOMap[tool.categorySlug];
            if (CategorySEO) {
              return <CategorySEO toolSlug={params.slug} toolName={tool.name} />;
            }
            return (
              <ToolSEOContent
                toolName={tool.name}
                intro={tool.intro}
                categoryName={category?.name}
                toolSlug={params.slug}
              />
            );
          })()}

          <div className="mt-12">
            <InternalLinksBlock
              title="Explore More Tools"
              links={internalLinks}
              columns={2}
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <TryTheseNext
            tools={relatedTools}
            categoryName={category?.name}
            categorySlug={category?.slug}
          />
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <SectionHeading
            title="Frequently Asked Questions"
          />
          <FaqAccordion items={faqs} />

          <RelatedTools currentToolSlug={params.slug} categorySlug={tool.categorySlug} />
        </div>
      </section>

      {relatedBlogPosts.length > 0 && (
        <section className="py-12 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Related Guides and Articles</h2>
            <ul className="space-y-3">
              {relatedBlogPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-2 text-brand-orange hover:text-brand-orange-hover font-medium text-sm group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange flex-shrink-0 group-hover:scale-125 transition-transform" />
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
