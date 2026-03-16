'use client';

import Link from 'next/link';
import { FileText, Globe, Code, ChevronDown, Terminal, PenTool, Database } from 'lucide-react';
import { useState } from 'react';
import HomeToolSearch from '@/components/HomeToolSearch';
import WebAppsSuite from '@/components/WebAppsSuite';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const categories = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Text Tools',
      description: 'Clean and format text for content writing, social media posts, and document preparation',
      tools: ['Remove Markdown Formatting', 'Unicode Bold Generator', 'Text Spacing Fixer'],
      link: '/categories/text-tools'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'SEO Tools',
      description: 'Generate meta tags, preview search results, and optimize web pages for better rankings',
      tools: ['Meta Tag Generator', 'Schema Markup Creator', 'Keyword Density Checker'],
      link: '/categories/seo-tools'
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Data Tools',
      description: 'Convert between JSON, CSV, XML, and YAML formats for API development and data processing',
      tools: ['JSON Formatter', 'CSV to JSON Converter', 'XML Formatter'],
      link: '/categories/data-tools'
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Code Tools',
      description: 'Format and minify HTML, CSS, and JavaScript for faster websites and cleaner code',
      tools: ['JSON Formatter', 'HTML Minifier', 'CSS Beautifier'],
      link: '/categories/code-tools'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Web Tools',
      description: 'Essential web development utilities for SEO, server configuration, and website management',
      tools: ['Robots.txt Generator', 'Sitemap XML Generator', 'Canonical Tag Checker'],
      link: '/categories/web-tools'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'AI Text Tools',
      description: 'Tools designed to clean, format, and optimize AI-generated text from systems like ChatGPT, Claude, Gemini, and other AI assistants',
      tools: ['Clean ChatGPT Text', 'Remove Markdown Formatting', 'Fix Copy Paste Formatting'],
      link: '/categories/ai-text-tools'
    }
  ];

  const featuredTools = [
    {
      title: 'Remove Markdown Formatting',
      description: 'Strip markdown syntax from AI-generated content and convert to clean plain text',
      link: '/tools/remove-markdown-formatting'
    },
    {
      title: 'JSON Formatter',
      description: 'Beautify and validate JSON for API responses and configuration files',
      link: '/tools/json-formatter'
    },
    {
      title: 'Meta Tag Generator',
      description: 'Create SEO meta tags including title, description, and Open Graph tags',
      link: '/tools/meta-tag-generator'
    },
    {
      title: 'CSV to JSON Converter',
      description: 'Transform CSV data into JSON format for API integration',
      link: '/tools/csv-to-json-converter'
    },
    {
      title: 'Word Counter',
      description: 'Count words, characters, paragraphs, sentences, and estimate reading time',
      link: '/tools/word-counter'
    },
    {
      title: 'Regex Tester',
      description: 'Test and debug regular expressions with live match highlighting',
      link: '/tools/regex-tester'
    },
    {
      title: 'JWT Decoder',
      description: 'Decode and inspect JSON Web Tokens for API debugging',
      link: '/tools/jwt-decoder'
    },
    {
      title: 'Keyword Density Checker',
      description: 'Analyze keyword frequency and density to optimize on-page SEO',
      link: '/tools/keyword-density-checker'
    },
    {
      title: 'Find and Replace',
      description: 'Search and replace text with support for plain text and regex patterns',
      link: '/tools/find-and-replace'
    },
    {
      title: 'SQL Formatter',
      description: 'Format and beautify SQL queries for readability and debugging',
      link: '/tools/sql-formatter'
    },
    {
      title: 'Base64 Encoder',
      description: 'Encode and decode Base64 strings for data transfer and storage',
      link: '/tools/base64-encoder'
    },
    {
      title: 'Schema Markup Generator',
      description: 'Generate structured data markup to improve search engine visibility',
      link: '/tools/schema-markup-generator'
    }
  ];

  const howItWorks = [
    { step: '1', title: 'Select your tool', description: 'Find the right tool by category or keyword search' },
    { step: '2', title: 'Paste your content', description: 'Enter text, code, JSON, or data directly in the browser' },
    { step: '3', title: 'Instant processing', description: 'All formatting and conversion happens locally in milliseconds' },
    { step: '4', title: 'Copy and use', description: 'Results are ready to copy, download, or process further' }
  ];

  const whyUse = [
    { title: 'Runs in your browser', description: 'All formatting and conversion happens locally. No uploads, no waiting.' },
    { title: 'No account needed', description: 'Access every tool instantly without registration or login' },
    { title: 'Privacy by design', description: 'Your data never leaves your device. Everything processes client-side.' },
    { title: 'Built for daily use', description: 'Created for developers, writers, marketers, and anyone who works with text and code' }
  ];

  const faqs = [
    {
      question: 'What is OneToolFix?',
      answer: 'OneToolFix provides free browser-based tools for text formatting, JSON validation, SEO optimization, code minification, and data conversion. All processing happens in your browser for instant results and complete privacy.'
    },
    {
      question: 'Are these tools completely free?',
      answer: 'Yes. All tools are free with no signup, no subscriptions, and no hidden fees. Use any tool as often as you need.'
    },
    {
      question: 'Do I need to create an account?',
      answer: 'No. Every tool works immediately without registration. Open the tool, paste your content, and get results.'
    },
    {
      question: 'What types of tools are available?',
      answer: 'Text Tools for formatting and cleanup, SEO Tools for meta tags and optimization, Data Tools for JSON/CSV/XML conversion, Code Tools for HTML/CSS/JS formatting, Web Tools for encoding and development tasks, and AI Text Tools for cleaning and formatting AI-generated content.'
    },
    {
      question: 'Do these tools work on mobile devices?',
      answer: 'Yes. All tools are fully responsive and work on phones, tablets, and desktops with the same functionality.'
    },
    {
      question: 'How do browser-based tools work?',
      answer: 'All processing happens locally in your browser using JavaScript. Your data never uploads to a server, which makes tools faster and keeps your content private.'
    },
    {
      question: 'Is my data saved or stored?',
      answer: 'No. Your content never leaves your device. We do not store, log, or track any data you process through the tools.'
    },
    {
      question: 'Which text formatting tools are included?',
      answer: 'Remove Markdown Formatting, Unicode Bold Text Generator, Text Spacing Fixer, Smart Quote Converter, Case Converter, Word Counter, and more. All tools handle common text cleanup tasks.'
    },
    {
      question: 'What SEO tools can I use?',
      answer: 'Meta Tag Generator, Title Tag Length Checker, Meta Description Checker, Open Graph Preview, and SERP Preview Tool. These help optimize pages for search engines.'
    },
    {
      question: 'Can I suggest new tools?',
      answer: 'Yes. We add tools based on user requests. Contact us through the site if you need a specific utility that is not currently available.'
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Free Online Tools for Text, SEO, JSON, Code & Web
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Browser-based utilities for formatting, validation, conversion, and cleanup. No signup required.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-10">
            <p className="text-sm text-gray-600 mb-4 text-center">
              Find tools for text formatting, JSON validation, SEO optimization, code minification, and data conversion
            </p>
            <HomeToolSearch />

            <div className="mb-8">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Tool categories">
                {[
                  { name: 'Text', slug: 'text-tools' },
                  { name: 'SEO', slug: 'seo-tools' },
                  { name: 'Data', slug: 'data-tools' },
                  { name: 'Code', slug: 'code-tools' },
                  { name: 'Web', slug: 'web-tools' },
                  { name: 'AI Text', slug: 'ai-text-tools' }
                ].map((cat) => (
                  <Link
                    key={cat.name}
                    href={`/categories/${cat.slug}`}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-medium transition-colors"
                    aria-label={`Filter by ${cat.name} tools`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-semibold mb-4 text-gray-700">Featured Tools</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {['Remove Markdown Formatting', 'Unicode Bold Text Generator', 'JSON Formatter', 'Meta Tag Generator', 'CSV to JSON Converter', 'Text Spacing Fixer'].map((tool) => (
                  <Link
                    key={tool}
                    href={`/tools/${tool.toLowerCase().replace(/\s+/g, '-')}`}
                    className="px-4 py-3 border border-gray-200 hover:border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors text-left"
                  >
                    {tool}
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/tools"
                className="inline-block px-8 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold rounded-xl transition-colors"
              >
                Explore Tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-semibold text-center mb-4">
            Browse Tools by Category
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Find the right tool for text formatting, JSON validation, SEO optimization, code minification, or data conversion
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.title}
                href={category.link}
                className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow block border border-brand-border"
              >
                <div className="text-brand-orange mb-4">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{category.title}</h3>
                <p className="text-gray-700 text-sm mb-4">{category.description}</p>
                <ul className="space-y-2">
                  {category.tools.map((tool) => (
                    <li key={tool} className="text-sm text-gray-600 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-semibold text-center mb-4">
            Most Used Tools
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Quick access to frequently used tools for text cleanup, JSON formatting, and SEO tasks
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featuredTools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.link}
                className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow border border-gray-100"
              >
                <h3 className="text-base font-semibold mb-2">{tool.title}</h3>
                <p className="text-sm text-gray-600">{tool.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Who Uses OneToolFix?
          </h2>

          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            OneToolFix is built for professionals who regularly work with text, data, and formatting.
            These browser-based utilities help solve small but frustrating problems instantly without
            installing software or writing scripts.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                  <Terminal className="w-6 h-6 text-brand-orange" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Developers and Engineering Teams
                </h3>
              </div>

              <p className="text-gray-600 mb-4">
                Developers frequently need to format JSON, encode URLs, clean copied text, and
                prepare data for APIs or debugging. OneToolFix makes these quick fixes possible
                directly in the browser.
              </p>

              <ul className="text-gray-600 text-sm space-y-2 mb-4">
                <li>• Format and validate JSON responses</li>
                <li>• Encode or decode URLs and Base64</li>
                <li>• Clean messy code snippets</li>
                <li>• Prepare data for APIs and debugging</li>
              </ul>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Recommended Tools:</p>
                <div className="flex flex-wrap gap-2">
                  <Link href="/tools/json-formatter" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    JSON Formatter
                  </Link>
                  <Link href="/tools/base64-encoder-decoder" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    Base64 Encoder
                  </Link>
                  <Link href="/tools/url-encoder-decoder" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    URL Encoder
                  </Link>
                  <Link href="/tools/json-validator" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    JSON Validator
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <PenTool className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  SEO Specialists and Content Teams
                </h3>
              </div>

              <p className="text-gray-600 mb-4">
                Content creators often deal with messy formatting when copying text from documents,
                spreadsheets, or CMS systems. These tools help clean and structure content before publishing.
              </p>

              <ul className="text-gray-600 text-sm space-y-2 mb-4">
                <li>• Clean copied content from Word or Docs</li>
                <li>• Remove extra spaces and formatting issues</li>
                <li>• Convert text case for titles and headings</li>
                <li>• Check word and character counts for SEO</li>
              </ul>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Recommended Tools:</p>
                <div className="flex flex-wrap gap-2">
                  <Link href="/tools/remove-markdown-formatting" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    Remove Markdown
                  </Link>
                  <Link href="/tools/text-case-converter" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    Case Converter
                  </Link>
                  <Link href="/tools/word-counter" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    Word Counter
                  </Link>
                  <Link href="/tools/seo-title-checker" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    SEO Title Checker
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                  <Database className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Data and Operations Professionals
                </h3>
              </div>

              <p className="text-gray-600 mb-4">
                Operations teams, analysts, and administrators often work with exported data
                from spreadsheets or systems. OneToolFix helps quickly clean and prepare
                that data without manual editing.
              </p>

              <ul className="text-gray-600 text-sm space-y-2 mb-4">
                <li>• Clean spreadsheet exports</li>
                <li>• Format datasets for reports</li>
                <li>• Remove unwanted characters or duplicates</li>
                <li>• Prepare structured text for automation tools</li>
              </ul>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Recommended Tools:</p>
                <div className="flex flex-wrap gap-2">
                  <Link href="/tools/csv-to-json-converter" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    CSV to JSON
                  </Link>
                  <Link href="/tools/duplicate-line-remover" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    Remove Duplicates
                  </Link>
                  <Link href="/tools/json-to-csv-converter" className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-brand-orange hover:text-brand-orange transition-colors">
                    JSON to CSV
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-semibold text-center mb-12">
            How OneToolFix Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-brand-orange text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-semibold text-center mb-4">
            Why Use Browser-Based Tools
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Fast, private, and accessible tools that work instantly without uploads or accounts
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUse.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-gray-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-semibold text-center mb-4">
            Free Online Tools Directory
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Explore a curated collection of the best free online tools for SEO, development, writing, image editing, and productivity
          </p>
          <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 border border-brand-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-lg font-semibold mb-3">Featured Tools Include</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>URL shorteners and link management tools</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>SEO analyzers and performance testing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Code validators and developer utilities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Writing tools and grammar checkers</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Tool Categories</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Image editors and background removers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>PDF converters and document tools</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Project management and collaboration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Math calculators and computational tools</span>
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6 text-center">
              Browse tools from trusted providers including Google, Moz, Ahrefs, Canva, Grammarly, Trello, and more
            </p>
            <div className="text-center">
              <Link
                href="/free-online-tools-directory"
                className="inline-block px-8 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold rounded-xl transition-colors"
              >
                Browse Directory
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-semibold text-center mb-4">
            Guides and Tutorials
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            In-depth articles on text formatting, SEO optimization, JSON handling, and developer workflows
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { slug: 'how-to-remove-markdown-formatting', title: 'How to Remove Markdown Formatting', excerpt: 'Complete guide to stripping markdown syntax and converting to clean plain text.' },
              { slug: 'why-title-tag-length-matters', title: 'Why Title Tag Length Matters for SEO', excerpt: 'Learn optimal title tag lengths and how to craft titles that display fully in search results.' },
              { slug: 'how-to-format-json-online', title: 'How to Format JSON Online', excerpt: 'Master JSON formatting with tips on structure, indentation, and validation.' },
              { slug: 'how-to-clean-ai-generated-text', title: 'How to Clean AI-Generated Text', excerpt: 'Fix formatting issues and improve readability in content from ChatGPT and other AI tools.' },
              { slug: 'what-open-graph-tags-do', title: 'What Open Graph Tags Do', excerpt: 'Learn how Open Graph tags control how your content appears when shared on social media.' },
              { slug: 'best-json-tools', title: 'Best JSON Tools', excerpt: 'Format, validate, and transform JSON data with the best free JSON tools for developers.' },
            ].map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow border border-gray-100 block"
              >
                <h3 className="text-base font-semibold mb-2 text-gray-900">{post.title}</h3>
                <p className="text-sm text-gray-600">{post.excerpt}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog" className="text-brand-orange hover:text-brand-orange-hover font-semibold text-sm">
              View all guides and tutorials →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <h2 className="text-3xl font-semibold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold pr-4">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-gray-700">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-semibold text-center mb-4">
            Find More Tools
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Explore all available tools organized by task type
          </p>
          <div className="max-w-4xl mx-auto bg-white rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/categories/text-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                Text formatting and cleanup tools
              </Link>
              <Link href="/categories/seo-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                SEO optimization and meta tag tools
              </Link>
              <Link href="/categories/data-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                JSON, CSV, and XML conversion tools
              </Link>
              <Link href="/categories/code-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                Code formatting and minification tools
              </Link>
              <Link href="/blog" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                Tool guides and tutorials
              </Link>
              <Link href="/about" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                About OneToolFix
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold mb-6">
              Free Online Tools for Developers, SEO Professionals, and Data Cleaning
            </h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                OneToolFix provides a collection of fast, browser-based utilities designed to help professionals clean text, format data, and solve common technical problems instantly. Our tools include JSON formatters, text cleaning utilities, CSV converters, HTML minifiers, and other developer and SEO tools.
              </p>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                Unlike traditional software, these tools run entirely in the browser. No installation, account creation, or downloads are required. Simply paste your data, run the tool, and copy the results.
              </p>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                Developers use OneToolFix to debug APIs and format structured data. Content teams use the platform to clean copied text and prepare content for publishing. Data professionals rely on these utilities to quickly transform exported datasets into usable formats.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                All tools are free, fast, and accessible directly from your browser.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WebAppsSuite />
    </div>
  );
}
