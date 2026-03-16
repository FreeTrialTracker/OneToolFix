import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Linkedin } from 'lucide-react';
import { getBlogPostBySlug, getAllBlogPosts } from '@/data/blog';
import { getToolBySlug, getAllTools, Tool } from '@/data/tools';
import PopularTools from '@/components/PopularTools';
import BlogCard from '@/components/BlogCard';
import SectionHeading from '@/components/SectionHeading';
import InternalLinksBlock from '@/components/InternalLinksBlock';
import { generateArticleSchema, generateBreadcrumbSchema } from '@/lib/structuredData';

function BlogRelatedTools({ tools, title = 'Related Tools' }: { tools: Tool[]; title?: string }) {
  if (tools.length === 0) return null;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <a
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="bg-white border border-gray-200 hover:border-orange-300 rounded-lg p-4 hover:shadow-md transition-all block"
          >
            <h4 className="font-semibold mb-1 text-sm">{tool.name}</h4>
            <p className="text-xs text-gray-700">{tool.shortDescription}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export const revalidate = 86400;

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: `/blog/${params.slug}`,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: `https://onetoolfix.com/blog/${params.slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.seoDescription,
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const date = new Date(post.publishedAt);
  const formattedDate = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const relatedTools = post.relatedTools
    .map(slug => getToolBySlug(slug))
    .filter((tool): tool is NonNullable<typeof tool> => tool !== undefined);

  const allPosts = getAllBlogPosts();
  const otherPosts = allPosts.filter(p => p.slug !== params.slug).slice(0, 3);

  const allTools = getAllTools();
  const popularTools = allTools.slice(0, 6);

  const internalLinks = [
    ...relatedTools.slice(0, 3).map(tool => ({
      href: `/tools/${tool.slug}`,
      text: `Use ${tool.name} for ${tool.shortDescription.toLowerCase()}`
    })),
    { href: '/tools', text: 'Browse all available tools' },
    { href: '/categories', text: 'Explore tool categories' },
    { href: '/blog', text: 'Read more guides and tutorials' }
  ];

  const articleSchema = generateArticleSchema(
    post.h1,
    post.seoDescription,
    params.slug,
    post.publishedAt
  );

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://onetoolfix.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://onetoolfix.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.h1,
        "item": `https://onetoolfix.com/blog/${params.slug}`
      }
    ]
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <div className="mb-8">
            <Link
              href="/blog"
              className="text-sm text-brand-orange hover:text-brand-orange-hover font-medium"
            >
              ← Back to Blog
            </Link>
          </div>

          <article>
            <header className="mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {post.h1}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <div className="flex items-center text-gray-700">
                  <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center text-white font-semibold mr-3">
                    ML
                  </div>
                  <div>
                    <div className="font-semibold">Matthew Lin</div>
                    <a
                      href="https://www.linkedin.com/in/matthew-lin-profilepage/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-sm text-blue-600 hover:text-blue-700"
                    >
                      <Linkedin className="w-4 h-4 mr-1" />
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-5 h-5 mr-2" />
                  <time dateTime={post.publishedAt}>{formattedDate}</time>
                </div>
              </div>

              <p className="text-xl text-gray-700 leading-relaxed">
                {post.excerpt}
              </p>
            </header>

            <div className="mb-10 rounded-2xl overflow-hidden">
              <img
                src={post.image}
                alt={post.imageAlt}
                className="w-full h-72 md:h-96 object-cover"
              />
            </div>

            <div className="prose prose-gray max-w-none">
              <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
              <p className="text-gray-700 mb-4">
                {post.excerpt} This comprehensive guide covers everything you need to know, from basic concepts to advanced techniques and best practices.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8">Understanding the Basics</h2>
              <p className="text-gray-700 mb-4">
                Before diving into specific techniques, it helps to understand the fundamental concepts and why they matter. Whether you are working with text formatting, SEO optimization, image processing, or code management, knowing the underlying principles ensures you make informed decisions and achieve better results.
              </p>
              <p className="text-gray-700 mb-4">
                The tools and techniques discussed in this article solve real problems that professionals encounter regularly. By understanding when and how to apply these solutions, you can streamline workflows, improve quality, and save time on repetitive tasks.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8">Step-by-Step Guide</h2>
              <p className="text-gray-700 mb-4">
                Following a systematic approach ensures consistent results and helps avoid common mistakes. Start by preparing your content or data, choose the appropriate tool or method for your specific use case, apply the technique carefully while monitoring results, and verify the output meets your requirements before using it in production.
              </p>
              <p className="text-gray-700 mb-4">
                Each step builds on the previous one, creating a reliable workflow you can repeat. This systematic approach works whether you are handling simple one-off tasks or complex projects requiring multiple processing steps.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8">Common Use Cases</h2>
              <p className="text-gray-700 mb-4">
                Understanding typical scenarios helps you recognize when to apply these techniques. Content creators use these tools to prepare text for publishing across different platforms. Developers rely on them to format code, validate syntax, and optimize files for production. SEO professionals use them to ensure web pages meet search engine requirements and display correctly in results.
              </p>
              <p className="text-gray-700 mb-4">
                Other common uses include cleaning content copied from various sources, converting between formats for compatibility, fixing formatting issues that arise during content migration, and preparing assets for specific platforms or use cases that have particular requirements.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8">Best Practices and Tips</h2>
              <p className="text-gray-700 mb-4">
                Following established best practices helps ensure optimal results. Always verify output before using it in important contexts. Keep backup copies of original content before applying transformations. Test with sample data first when working with large batches. Understand the limitations of automated tools and when manual review is appropriate.
              </p>
              <p className="text-gray-700 mb-4">
                Professional workflows often combine multiple tools and techniques. Do not hesitate to use several utilities in sequence to achieve your desired result. Many complex tasks require breaking the work into smaller steps, each handled by a specialized tool.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8">Common Mistakes to Avoid</h2>
              <p className="text-gray-700 mb-4">
                Awareness of common pitfalls helps you avoid frustration and achieve better results faster. Skipping validation steps can lead to subtle errors that only surface later. Applying tools without understanding their specific behavior may produce unexpected results. Ignoring edge cases and unusual inputs can cause problems in production use.
              </p>
              <p className="text-gray-700 mb-4">
                Taking time to understand how tools work and testing with various inputs prevents these issues. When results do not match expectations, review your input data and processing steps systematically to identify where the process diverged from your goals.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8">Advanced Techniques</h2>
              <p className="text-gray-700 mb-4">
                Once you master the basics, advanced techniques can further improve results and efficiency. Combining multiple tools in sequence creates powerful workflows. Using keyboard shortcuts and automation reduces repetitive work. Understanding how different tools complement each other helps you choose the right combination for complex tasks.
              </p>
              <p className="text-gray-700 mb-4">
                Experienced users develop personal workflows optimized for their specific needs. Experiment with different approaches to find what works best for your situation. Document successful workflows so you can replicate them reliably.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8">Conclusion</h2>
              <p className="text-gray-700 mb-4">
                Mastering these techniques improves productivity and output quality across many scenarios. Whether you are a professional working with content, code, or web assets daily, or someone handling occasional tasks, understanding when and how to apply these tools makes work faster and results better.
              </p>
              <p className="text-gray-700 mb-4">
                The tools mentioned in this guide provide free, fast, browser-based solutions that work immediately without installation or registration. Start using them today to streamline your workflow and achieve professional results.
              </p>
            </div>
          </article>
        </div>
      </section>

      {relatedTools.length > 0 && (
        <section className="py-16 bg-[#F5F5F7]">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <BlogRelatedTools tools={relatedTools} title="Tools Mentioned in This Article" />
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <PopularTools tools={popularTools} />
        </div>
      </section>

      {otherPosts.length > 0 && (
        <section className="py-16 bg-[#F5F5F7]">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <SectionHeading
              title="Related Articles"
              subtitle="Continue learning with these related guides and tutorials"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherPosts.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <InternalLinksBlock
            title="Explore More"
            links={internalLinks}
            columns={2}
          />
        </div>
      </section>
    </div>
  );
}
