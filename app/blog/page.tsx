import type { Metadata } from 'next';
import { getAllBlogPosts } from '@/data/blog';
import InternalLinksBlock from '@/components/InternalLinksBlock';
import BlogSearch from '@/components/BlogSearch';

export const metadata: Metadata = {
  title: 'Blog - Guides, Tutorials & Best Practices | OneToolFix',
  description: 'Guides, tutorials, and best practices for using online tools effectively. Learn tips and techniques to improve your workflow with text, SEO, code, and data tools.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog - Guides, Tutorials & Best Practices | OneToolFix',
    description: 'Guides, tutorials, and best practices for using online tools effectively.',
    url: 'https://onetoolfix.com/blog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - Guides, Tutorials & Best Practices | OneToolFix',
    description: 'Guides, tutorials, and best practices for using online tools effectively.',
  },
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  const internalLinks = [
    { href: '/tools', text: 'Browse all available tools and utilities' },
    { href: '/categories/text-tools', text: 'Explore Text Tools for content formatting' },
    { href: '/categories/seo-tools', text: 'Check out SEO Tools for optimization' },
    { href: '/categories/code-tools', text: 'Discover Code Tools for development' },
    { href: '/categories', text: 'View all tool categories' },
    { href: '/about', text: 'Learn about the OneToolFix platform' }
  ];

  return (
    <div>
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Blog
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
              Guides, tutorials, and best practices for using online tools effectively. Learn tips and techniques to improve your workflow.
            </p>
          </div>

          <BlogSearch posts={posts} />
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-2xl font-semibold mb-6">
            Learn to Use Tools More Effectively
          </h2>
          <div className="prose prose-gray max-w-none mb-8">
            <p className="text-gray-700 mb-4">
              The OneToolFix blog provides comprehensive guides, tutorials, and best practices for using online utility tools effectively. Our articles cover everything from basic tool usage to advanced techniques that help you work faster and produce better results. Whether you are new to online tools or an experienced user looking to optimize your workflow, our blog offers valuable insights and practical advice.
            </p>
            <p className="text-gray-700 mb-4">
              Text formatting articles explore the nuances of content preparation including markdown syntax, Unicode text styles, spacing normalization, and quote conversion. Learn how to clean text efficiently, prepare content for different platforms, and use advanced text manipulation techniques that save time in content creation workflows.
            </p>
            <p className="text-gray-700 mb-4">
              SEO-focused content delves into search engine optimization strategies using our meta tag generators, title tag checkers, and Open Graph preview tools. Discover how to craft effective meta descriptions, check title tag lengths for optimal display, preview social sharing appearance, and follow current SEO best practices that improve search visibility.
            </p>
            <p className="text-gray-700 mb-4">
              Image optimization guides cover alt text quality, dimension verification, format conversion, and accessibility requirements for web images. Learn how to write effective alt text for screen readers, check image dimensions for specific requirements, convert between PNG and JPG formats, and ensure images meet both performance and accessibility standards.
            </p>
            <p className="text-gray-700 mb-4">
              Code formatting articles help developers understand best practices for JSON, HTML, CSS, and JavaScript formatting. Topics include proper formatting for readability, validation techniques for catching errors, minification strategies for production deployment, and debugging common syntax problems. These guides explain not just how to use our tools but why proper code formatting matters for maintainability and collaboration.
            </p>
            <p className="text-gray-700 mb-4">
              Web development tutorials cover essential utilities for modern web development including robots.txt generation, XML sitemap creation, canonical tag validation, and redirect rule configuration. Each article provides practical examples and real-world use cases that demonstrate how these tools fit into development workflows and site maintenance tasks.
            </p>
            <p className="text-gray-700 mb-4">
              Our blog regularly publishes new content based on user questions, emerging web standards, and tool updates. Subscribe to stay informed about new articles, tool releases, and updates to existing utilities. We welcome topic suggestions and questions that can inspire future blog posts addressing the needs of our community.
            </p>
          </div>

          <InternalLinksBlock
            title="Popular Resources"
            links={internalLinks}
            columns={2}
          />
        </div>
      </section>
    </div>
  );
}
