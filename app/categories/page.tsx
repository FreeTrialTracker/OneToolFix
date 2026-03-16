import Link from 'next/link';
import { categories } from '@/data/categories';
import CategoryCard from '@/components/CategoryCard';
import InternalLinksBlock from '@/components/InternalLinksBlock';

export default function CategoriesPage() {
  const internalLinks = [
    { href: '/tools', text: 'View all available tools in one place' },
    { href: '/categories/text-tools', text: 'Start with Text Tools for content work' },
    { href: '/categories/seo-tools', text: 'Explore SEO Tools for optimization' },
    { href: '/categories/data-tools', text: 'Check out Data Tools for structured data conversion' },
    { href: '/categories/code-tools', text: 'Discover Code Tools for development' },
    { href: '/blog', text: 'Read tool guides and tutorials' },
    { href: '/about', text: 'Learn about OneToolFix mission' }
  ];

  return (
    <div>
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Tool Categories
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Browse our organized collection of tools by category. Each category contains specialized utilities designed for specific tasks and workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-2xl font-semibold mb-6">
            Find the Right Tool for Your Task
          </h2>
          <div className="prose prose-gray max-w-none mb-8">
            <p className="text-gray-700 mb-4">
              OneToolFix organizes utilities into six main categories to help you quickly find the right tool for your specific needs. Whether you are working with text content, optimizing for search engines, converting structured data, formatting code, building web applications, or handling general utility tasks, our categorized approach makes tool discovery fast and intuitive.
            </p>
            <p className="text-gray-700 mb-4">
              Text Tools focus on content manipulation and formatting. These utilities help writers, editors, and content creators clean text, convert formats, fix spacing issues, and prepare content for publication across various platforms. From removing markdown formatting to generating Unicode text styles, text tools streamline content preparation workflows.
            </p>
            <p className="text-gray-700 mb-4">
              SEO Tools are designed for website owners and digital marketers who need to optimize content for search engines. Generate properly formatted meta tags, check title and description lengths, preview Open Graph tags for social sharing, and ensure web pages follow SEO best practices that improve search visibility.
            </p>
            <p className="text-gray-700 mb-4">
              Data Tools help developers and analysts convert, validate, and transform structured data formats. Work with JSON, CSV, XML, YAML, Base64, and URL query parameters. These utilities are essential for API development, data processing, configuration management, and debugging workflows.
            </p>
            <p className="text-gray-700 mb-4">
              Code Tools support developers with formatters and minifiers for multiple programming languages. Format JSON for readability, minify HTML and CSS for production, beautify JavaScript for maintainability, and ensure code quality. These tools integrate seamlessly into development workflows.
            </p>
            <p className="text-gray-700 mb-4">
              Web Tools provide essential utilities for web development and site maintenance. Generate robots.txt files for search engine crawling, create XML sitemaps, check canonical tags for SEO, and generate redirect rules for server configuration. These tools help maintain proper site structure and improve crawlability.
            </p>
            <p className="text-gray-700 mb-4">
              Utility Tools encompass miscellaneous utilities that remain valuable for everyday digital work. Convert text between different cases, count words and characters, remove unwanted line breaks, and eliminate duplicate lines from text. These general-purpose utilities solve common problems that arise regularly when working with digital content.
            </p>
          </div>

          <InternalLinksBlock
            title="Quick Links"
            links={internalLinks}
            columns={2}
          />
        </div>
      </section>
    </div>
  );
}
