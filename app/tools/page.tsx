import { getAllTools } from '@/data/tools';
import { categories } from '@/data/categories';
import ToolSearch from '@/components/ToolSearch';
import PopularTools from '@/components/PopularTools';
import FaqAccordion from '@/components/FaqAccordion';
import SectionHeading from '@/components/SectionHeading';
import InternalLinksBlock from '@/components/InternalLinksBlock';

export default function ToolsPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q || '';
  const tools = getAllTools();

  const faqs = [
    {
      question: 'How many tools are available on OneToolFix?',
      answer: `OneToolFix currently offers ${tools.length} tools across six categories including text, SEO, data, code, web, and utility tools. We regularly add new tools based on user feedback and needs.`
    },
    {
      question: 'Do I need to install anything to use these tools?',
      answer: 'No installation required. All tools run directly in your web browser. Simply navigate to the tool you need and start using it immediately without downloads or plugins.'
    },
    {
      question: 'Can I use multiple tools at the same time?',
      answer: 'Yes, you can open multiple tools in different browser tabs or windows and use them simultaneously. Each tool operates independently in your browser.'
    },
    {
      question: 'Are there any file size limits?',
      answer: 'Most tools can handle files up to several megabytes. Since processing happens in your browser, limits depend on your device capabilities rather than server restrictions.'
    },
    {
      question: 'How do I request a new tool?',
      answer: 'You can request new tools by contacting us through our contact page. We prioritize tool requests based on user demand and usefulness to the community.'
    }
  ];

  const internalLinks = categories.map(cat => ({
    href: `/categories/${cat.slug}`,
    text: `Browse ${cat.name} for ${cat.shortDescription.toLowerCase()}`
  })).concat([
    { href: '/blog', text: 'Read guides and tutorials on using tools effectively' },
    { href: '/about', text: 'Learn about OneToolFix mission and values' }
  ]);

  return (
    <div>
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              All Tools
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-3">
              Browse our complete collection of fast, browser-based utility tools for text, SEO, data, code, and more.
            </p>
            <p className="text-sm text-gray-600">
              {tools.length} tools across {categories.length} categories
            </p>
          </div>

          <ToolSearch tools={tools} initialQuery={query} />
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-2xl font-semibold mb-6">
            Your Complete Online Toolkit
          </h2>
          <div className="prose prose-gray max-w-none mb-8">
            <p className="text-gray-700 mb-4">
              OneToolFix provides a comprehensive suite of browser-based utility tools designed for developers, content creators, SEO professionals, and anyone who needs quick access to powerful formatting and conversion utilities. All tools run entirely in your browser, ensuring your data stays private and processing happens instantly without server delays.
            </p>
            <p className="text-gray-700 mb-4">
              Our text tools help you clean, format, and transform text content with utilities like the Markdown Formatter, Unicode Text Generator, and Text Spacing Fixer. These tools are perfect for preparing content for web publishing, social media, or documentation.
            </p>
            <p className="text-gray-700 mb-4">
              For SEO professionals and website owners, our SEO tools include the Meta Tag Generator, Title Tag Length Checker, and Open Graph Tag Preview. These utilities help optimize web pages for better search engine visibility and create properly formatted meta tags for social sharing.
            </p>
            <p className="text-gray-700 mb-4">
              Data tools help developers and analysts convert, validate, and transform structured data formats. Tools like the JSON Validator, CSV to JSON Converter, XML Formatter, YAML to JSON Converter, and Base64 Encoder/Decoder streamline data processing workflows and API development tasks with instant browser-based conversions.
            </p>
            <p className="text-gray-700 mb-4">
              Code tools support developers with formatters and minifiers for JSON, HTML, CSS, and JavaScript. These tools ensure code is properly formatted for readability during development and optimized for production deployment with reduced file sizes and faster load times.
            </p>
            <p className="text-gray-700 mb-4">
              Web tools handle essential site management tasks including robots.txt generation, XML sitemap creation, canonical tag checking, and redirect rule generation. These utilities help maintain proper site structure and improve search engine crawlability.
            </p>
            <p className="text-gray-700 mb-4">
              Our commitment to privacy means all processing happens locally in your browser. We do not store, collect, or transmit your data to any servers. This approach also ensures tools work instantly without network latency, making OneToolFix the fastest way to accomplish common formatting and conversion tasks.
            </p>
          </div>

          <InternalLinksBlock
            title="Explore by Category"
            links={internalLinks}
            columns={2}
          />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <PopularTools
            tools={tools.slice(0, 6)}
            title="Most Popular Tools"
            subtitle="The tools our community uses most"
          />
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <SectionHeading
            title="Frequently Asked Questions"
          />
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="py-16 bg-white">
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
