export interface Tag {
  slug: string;
  name: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  relatedTags: string[];
  categorySlug?: string;
  subcluster?: string;
}

export const tags: Tag[] = [
  {
    slug: 'json',
    name: 'JSON',
    description: 'Tools for formatting, validating, converting, and working with JSON data',
    seoTitle: 'JSON Tools – Format, Validate, and Convert JSON',
    seoDescription: 'Free online JSON tools for formatting, validating, converting, and working with JSON data. JSON formatter, validator, minifier, diff tool, and more.',
    h1: 'JSON Tools',
    intro: 'JSON (JavaScript Object Notation) is the standard data format for APIs, configuration files, and web applications. These tools help you format, validate, compare, convert, and query JSON data without any setup or installation.',
    relatedTags: ['data', 'api', 'developer', 'yaml', 'csv'],
    categorySlug: 'data-tools',
    subcluster: 'JSON Tools'
  },
  {
    slug: 'markdown',
    name: 'Markdown',
    description: 'Tools for removing, converting, and working with Markdown formatting',
    seoTitle: 'Markdown Tools – Remove and Convert Markdown Formatting',
    seoDescription: 'Free tools for removing markdown formatting, converting markdown to HTML, and cleaning markdown syntax from text and AI-generated content.',
    h1: 'Markdown Tools',
    intro: 'Markdown is a lightweight formatting syntax used by AI assistants, documentation platforms, and content tools. These tools help you remove markdown formatting from AI output, convert markdown to HTML, and work with markdown in any workflow.',
    relatedTags: ['text-cleanup', 'html', 'ai', 'formatting', 'plain-text'],
    categorySlug: 'text-tools',
    subcluster: 'Markdown Tools'
  },
  {
    slug: 'seo',
    name: 'SEO',
    description: 'Tools for on-page SEO, meta tags, schema markup, and search optimization',
    seoTitle: 'SEO Tools – On-Page Optimization, Meta Tags, and Schema',
    seoDescription: 'Free SEO tools for meta tag generation, title length checking, schema markup, SERP preview, and on-page optimization.',
    h1: 'SEO Tools',
    intro: 'Search engine optimization requires careful attention to meta tags, page structure, and structured data. These tools help you generate meta tags, validate title lengths, create schema markup, and preview how your pages appear in search results.',
    relatedTags: ['on-page-seo', 'technical-seo', 'metadata', 'schema', 'serp'],
    categorySlug: 'seo-tools',
    subcluster: 'SEO Meta Tools'
  },
  {
    slug: 'on-page-seo',
    name: 'On-Page SEO',
    description: 'Tools for optimizing individual web pages for search engines',
    seoTitle: 'On-Page SEO Tools – Title Tags, Meta Descriptions, Keywords',
    seoDescription: 'Free on-page SEO tools for optimizing title tags, meta descriptions, keyword density, and page-level SEO signals.',
    h1: 'On-Page SEO Tools',
    intro: 'On-page SEO covers everything you control on a single web page: title tags, meta descriptions, heading structure, keyword usage, and content quality. These tools help you get every on-page signal right before you publish.',
    relatedTags: ['seo', 'title-tag', 'meta-tags', 'metadata', 'keywords'],
    categorySlug: 'seo-tools',
    subcluster: 'SEO Meta Tools'
  },
  {
    slug: 'technical-seo',
    name: 'Technical SEO',
    description: 'Tools for robots.txt, canonical tags, sitemaps, redirects, and crawlability',
    seoTitle: 'Technical SEO Tools – Robots, Canonical, Sitemaps, Redirects',
    seoDescription: 'Free technical SEO tools for generating robots.txt, canonical tags, XML sitemaps, redirect rules, and hreflang tags.',
    h1: 'Technical SEO Tools',
    intro: 'Technical SEO ensures search engines can efficiently crawl and index your website. These tools help you generate robots.txt files, create canonical tags, build XML sitemaps, and configure proper redirect rules.',
    relatedTags: ['seo', 'crawling', 'indexing', 'canonical', 'robots', 'sitemap'],
    categorySlug: 'seo-tools',
    subcluster: 'Technical SEO Tools'
  },
  {
    slug: 'title-tag',
    name: 'Title Tag',
    description: 'Tools for checking, generating, and optimizing HTML title tags',
    seoTitle: 'Title Tag Tools – Check Length and Optimize Title Tags',
    seoDescription: 'Free tools for checking title tag length, generating SEO titles, and previewing how title tags appear in Google search results.',
    h1: 'Title Tag Tools',
    intro: 'Title tags are one of the most important on-page SEO elements. These tools help you check title tag character length, preview how titles display in search results, and optimize your titles for maximum click-through rates.',
    relatedTags: ['seo', 'on-page-seo', 'metadata', 'meta-tags', 'serp'],
    categorySlug: 'seo-tools',
    subcluster: 'SEO Meta Tools'
  },
  {
    slug: 'meta-tags',
    name: 'Meta Tags',
    description: 'Tools for generating and validating HTML meta tags',
    seoTitle: 'Meta Tag Tools – Generate and Validate HTML Meta Tags',
    seoDescription: 'Free tools for generating meta title, meta description, Open Graph, Twitter Card, and robots meta tags for better SEO.',
    h1: 'Meta Tag Tools',
    intro: 'Meta tags control how your pages appear in search results and social media. These tools help you generate properly formatted meta tags, check character lengths, preview social media cards, and validate your metadata implementation.',
    relatedTags: ['seo', 'on-page-seo', 'title-tag', 'open-graph', 'metadata'],
    categorySlug: 'seo-tools',
    subcluster: 'SEO Meta Tools'
  },
  {
    slug: 'schema',
    name: 'Schema Markup',
    description: 'Tools for generating JSON-LD structured data and schema markup',
    seoTitle: 'Schema Markup Tools – JSON-LD Structured Data Generators',
    seoDescription: 'Free tools for generating schema markup in JSON-LD format for articles, FAQs, breadcrumbs, and other structured data types.',
    h1: 'Schema Markup Tools',
    intro: 'Schema markup (structured data) helps search engines understand your content and enables rich results in search. These tools help you generate JSON-LD schema for articles, FAQs, breadcrumbs, and other schema types supported by Google.',
    relatedTags: ['seo', 'technical-seo', 'structured-data', 'json-ld', 'rich-results'],
    categorySlug: 'seo-tools',
    subcluster: 'Schema and Structured Data Tools'
  },
  {
    slug: 'text-cleanup',
    name: 'Text Cleanup',
    description: 'Tools for cleaning, normalizing, and fixing common text formatting issues',
    seoTitle: 'Text Cleanup Tools – Remove Formatting, Fix Spacing, Clean Text',
    seoDescription: 'Free text cleanup tools for removing formatting, fixing spacing issues, stripping markdown, and cleaning copied or AI-generated text.',
    h1: 'Text Cleanup Tools',
    intro: 'Text often arrives with unwanted formatting from PDFs, AI tools, copy-paste operations, and document editors. These cleanup tools remove markdown, fix spacing, strip line breaks, deduplicate lines, and normalize text for clean, reusable output.',
    relatedTags: ['formatting', 'markdown', 'ai', 'plain-text', 'writer'],
    categorySlug: 'text-tools',
    subcluster: 'Text Cleanup Tools'
  },
  {
    slug: 'formatting',
    name: 'Formatting',
    description: 'Tools for formatting and restructuring text and code',
    seoTitle: 'Formatting Tools – Text and Code Formatters Online',
    seoDescription: 'Free formatting tools for text, JSON, CSV, HTML, CSS, JavaScript, SQL, and more. Format and beautify any content instantly.',
    h1: 'Text and Code Formatting Tools',
    intro: 'Proper formatting makes content readable, maintainable, and professional. These tools format text for publishing, beautify code for readability, and normalize data for consistent structure — all in your browser.',
    relatedTags: ['text-cleanup', 'developer', 'json', 'html', 'css'],
    subcluster: 'Formatting Tools'
  },
  {
    slug: 'ai',
    name: 'AI Text',
    description: 'Tools for cleaning and formatting AI-generated text from ChatGPT, Claude, and other AI tools',
    seoTitle: 'AI Text Tools – Clean and Format AI-Generated Content',
    seoDescription: 'Free tools for cleaning AI-generated text from ChatGPT, Claude, and other AI assistants. Remove markdown, fix spacing, and prepare AI content for publishing.',
    h1: 'AI Text Cleaning Tools',
    intro: 'AI assistants like ChatGPT and Claude produce text with markdown formatting, inconsistent spacing, and other artifacts that need cleaning before use. These tools help you strip AI formatting, normalize paragraphs, fix bullet points, and prepare AI content for any platform.',
    relatedTags: ['text-cleanup', 'markdown', 'plain-text', 'chatgpt', 'formatting'],
    categorySlug: 'ai-text-tools',
    subcluster: 'AI Text Cleanup Tools'
  },
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    description: 'Tools specifically designed for cleaning and formatting ChatGPT output',
    seoTitle: 'ChatGPT Text Tools – Clean and Format ChatGPT Responses',
    seoDescription: 'Free tools for cleaning ChatGPT responses. Remove markdown formatting, fix spacing, strip bullet points, and convert ChatGPT output to plain text.',
    h1: 'ChatGPT Text Cleaning Tools',
    intro: 'ChatGPT responses often include markdown formatting with asterisks, headers, code blocks, and bullet points. These tools help you convert ChatGPT output to clean plain text ready for emails, documents, and platforms that do not render markdown.',
    relatedTags: ['ai', 'text-cleanup', 'markdown', 'plain-text', 'formatting'],
    categorySlug: 'ai-text-tools',
    subcluster: 'AI Text Cleanup Tools'
  },
  {
    slug: 'csv',
    name: 'CSV',
    description: 'Tools for formatting, converting, and working with CSV data',
    seoTitle: 'CSV Tools – Format, Convert, and Clean CSV Data',
    seoDescription: 'Free online CSV tools for formatting, cleaning, converting, and extracting data from CSV files. CSV to JSON, CSV formatter, CSV cleaner, and more.',
    h1: 'CSV Tools',
    intro: 'CSV is the standard format for tabular data in spreadsheets, databases, and data pipelines. These tools help you format, clean, convert, and extract data from CSV files without any software installation.',
    relatedTags: ['data', 'json', 'spreadsheet', 'data-conversion', 'developer'],
    categorySlug: 'data-tools',
    subcluster: 'CSV and Spreadsheet Tools'
  },
  {
    slug: 'html',
    name: 'HTML',
    description: 'Tools for formatting, minifying, converting, and working with HTML',
    seoTitle: 'HTML Tools – Format, Minify, Convert, and Escape HTML',
    seoDescription: 'Free online HTML tools for formatting, minifying, escaping, and converting HTML. HTML formatter, minifier, escape tool, link extractor, and more.',
    h1: 'HTML Tools',
    intro: 'HTML is the foundation of every web page. These tools help you format and beautify HTML for readability, minify HTML for production, escape special characters, convert to and from markdown, and extract links and meta tags.',
    relatedTags: ['developer', 'markdown', 'css', 'web', 'code'],
    categorySlug: 'code-tools',
    subcluster: 'HTML and Markup Tools'
  },
  {
    slug: 'css',
    name: 'CSS',
    description: 'Tools for formatting, minifying, and generating CSS',
    seoTitle: 'CSS Tools – Format, Minify, and Generate CSS',
    seoDescription: 'Free online CSS tools for formatting, minifying, and generating CSS code. CSS formatter, minifier, gradient generator, box shadow generator, and more.',
    h1: 'CSS Tools',
    intro: 'CSS controls the visual presentation of web pages. These tools help you format CSS for readability, minify CSS for production, generate gradients and shadows, convert colors, and work with all aspects of stylesheet development.',
    relatedTags: ['developer', 'html', 'design', 'web', 'code'],
    categorySlug: 'code-tools',
    subcluster: 'CSS and Styling Tools'
  },
  {
    slug: 'developer',
    name: 'Developer',
    description: 'Tools built for web developers and software engineers',
    seoTitle: 'Developer Tools – Web Development Utilities Online',
    seoDescription: 'Free online developer tools for formatting, encoding, debugging, and working with JSON, HTML, CSS, JavaScript, regex, JWT, and more.',
    h1: 'Developer Tools',
    intro: 'Developer tools handle the everyday tasks that slow down engineering workflows. Format code, encode strings, decode tokens, test regex patterns, convert data formats, and debug APIs — all in your browser with no setup.',
    relatedTags: ['json', 'html', 'css', 'javascript', 'api', 'encoding'],
    subcluster: 'Developer Debugging Tools'
  },
  {
    slug: 'encoding',
    name: 'Encoding',
    description: 'Tools for encoding and decoding Base64, URL, and HTML entities',
    seoTitle: 'Encoding Tools – Base64, URL, and HTML Entity Encoder/Decoder',
    seoDescription: 'Free encoding tools for Base64 encoding and decoding, URL encoding, HTML entity escaping, and other encoding conversions.',
    h1: 'Encoding and Decoding Tools',
    intro: 'Encoding converts data into safe formats for transmission, storage, and display. These tools handle Base64 encoding and decoding, URL percent-encoding, HTML entity escaping, and other common encoding tasks developers need regularly.',
    relatedTags: ['base64', 'url', 'developer', 'security', 'api'],
    categorySlug: 'data-tools',
    subcluster: 'Encoding Tools'
  },
  {
    slug: 'base64',
    name: 'Base64',
    description: 'Tools for encoding and decoding Base64 strings',
    seoTitle: 'Base64 Tools – Encode and Decode Base64 Online',
    seoDescription: 'Free online Base64 encoder and decoder. Convert text to Base64 and decode Base64 strings back to plain text instantly.',
    h1: 'Base64 Encoder and Decoder Tools',
    intro: 'Base64 encoding converts binary data into a text-safe format used in emails, data URLs, API authentication, and data transmission. These tools let you encode text to Base64 and decode Base64 strings back to readable text.',
    relatedTags: ['encoding', 'developer', 'url', 'binary', 'api'],
    categorySlug: 'data-tools',
    subcluster: 'Encoding Tools'
  },
  {
    slug: 'plain-text',
    name: 'Plain Text',
    description: 'Tools for converting formatted content to clean plain text',
    seoTitle: 'Plain Text Converter Tools – Remove Formatting Online',
    seoDescription: 'Free tools for converting markdown, HTML, and AI-formatted text to clean plain text. Remove all formatting and get pure readable text.',
    h1: 'Plain Text Conversion Tools',
    intro: 'Plain text is required by many platforms, systems, and use cases that do not support rich formatting. These tools convert markdown, HTML, AI output, and other formatted text into clean plain text without any styling or syntax.',
    relatedTags: ['text-cleanup', 'markdown', 'ai', 'formatting', 'html'],
    categorySlug: 'text-tools',
    subcluster: 'Text Cleanup Tools'
  },
  {
    slug: 'character-count',
    name: 'Character Count',
    description: 'Tools for counting characters, words, and checking length limits',
    seoTitle: 'Character Count Tools – Count Characters and Words Online',
    seoDescription: 'Free tools for counting characters, words, and checking content against length limits for SEO, social media, and publishing.',
    h1: 'Character Count and Word Count Tools',
    intro: 'Character limits matter for title tags, meta descriptions, tweets, social media bios, and countless other contexts. These tools help you count characters and words, track against limits, and ensure your content fits where it needs to go.',
    relatedTags: ['seo', 'writing', 'word-count', 'title-tag', 'writer'],
    subcluster: 'Character Count Tools'
  },
  {
    slug: 'regex',
    name: 'Regex',
    description: 'Tools for testing, building, and debugging regular expressions',
    seoTitle: 'Regex Tools – Test and Build Regular Expressions Online',
    seoDescription: 'Free online regex tools for testing and building regular expressions. Test patterns, generate common regex, and debug with visual matching.',
    h1: 'Regular Expression Tools',
    intro: 'Regular expressions are powerful patterns for matching, extracting, and validating text. These tools let you test regex patterns with real-time highlighting, build common patterns without memorizing syntax, and debug complex expressions.',
    relatedTags: ['developer', 'pattern', 'validation', 'code', 'testing'],
    categorySlug: 'code-tools',
    subcluster: 'Developer Debugging Tools'
  },
  {
    slug: 'structured-data',
    name: 'Structured Data',
    description: 'Tools for generating and validating JSON-LD structured data',
    seoTitle: 'Structured Data Tools – JSON-LD Schema Generators',
    seoDescription: 'Free structured data tools for generating JSON-LD schema markup for rich results. Create schema for articles, FAQs, breadcrumbs, and more.',
    h1: 'Structured Data and Schema Tools',
    intro: 'Structured data helps search engines understand your content and qualify for rich results like FAQ accordions, breadcrumbs, and article cards. These tools generate valid JSON-LD schema markup for all major schema types.',
    relatedTags: ['seo', 'schema', 'json-ld', 'technical-seo', 'rich-results'],
    categorySlug: 'seo-tools',
    subcluster: 'Schema and Structured Data Tools'
  },
  {
    slug: 'open-graph',
    name: 'Open Graph',
    description: 'Tools for generating and previewing Open Graph meta tags',
    seoTitle: 'Open Graph Tools – Generate and Preview OG Tags',
    seoDescription: 'Free tools for generating Open Graph meta tags and previewing how pages appear when shared on Facebook, Twitter, and LinkedIn.',
    h1: 'Open Graph Meta Tag Tools',
    intro: 'Open Graph tags control how your content appears when shared on social media. These tools help you generate og:title, og:description, og:image, and other OG tags, and preview exactly how your pages will look when shared.',
    relatedTags: ['seo', 'social-media', 'metadata', 'meta-tags', 'sharing'],
    categorySlug: 'seo-tools',
    subcluster: 'SEO Meta Tools'
  },
  {
    slug: 'data-conversion',
    name: 'Data Conversion',
    description: 'Tools for converting between data formats like JSON, CSV, XML, and YAML',
    seoTitle: 'Data Conversion Tools – Convert JSON, CSV, XML, YAML',
    seoDescription: 'Free data conversion tools for converting between JSON, CSV, XML, YAML, and other data formats. Fast browser-based data transformations.',
    h1: 'Data Conversion Tools',
    intro: 'Data rarely arrives in the format you need. These conversion tools let you transform between JSON, CSV, XML, YAML, and other structured formats quickly and cleanly without writing code or installing software.',
    relatedTags: ['json', 'csv', 'xml', 'yaml', 'developer', 'data'],
    categorySlug: 'data-tools',
    subcluster: 'Data Conversion Tools'
  },
  {
    slug: 'performance',
    name: 'Performance',
    description: 'Tools for minifying code and optimizing web performance',
    seoTitle: 'Web Performance Tools – Minify HTML, CSS, and JavaScript',
    seoDescription: 'Free tools for minifying HTML, CSS, and JavaScript to improve website performance. Reduce file sizes and improve page load times.',
    h1: 'Web Performance Optimization Tools',
    intro: 'Page speed is a ranking factor and user experience signal. These tools help you minify HTML, CSS, and JavaScript to reduce file sizes, remove unnecessary whitespace, and optimize code for production deployment.',
    relatedTags: ['minifier', 'html', 'css', 'javascript', 'web', 'developer'],
    categorySlug: 'code-tools',
    subcluster: 'Performance and Minification Tools'
  },
  {
    slug: 'writing',
    name: 'Writing',
    description: 'Tools for writers, content creators, and copywriters',
    seoTitle: 'Writing Tools – Utilities for Writers and Content Creators',
    seoDescription: 'Free writing tools for content creators, copywriters, and writers. Word counters, text formatters, case converters, and more.',
    h1: 'Writing Tools for Content Creators',
    intro: 'Content creation requires tools that handle the practical side of writing: counting words, converting cases, removing formatting artifacts, generating text, and preparing copy for different platforms. These tools make the writing workflow faster and cleaner.',
    relatedTags: ['text-cleanup', 'writer', 'formatting', 'word-count', 'character-count'],
    categorySlug: 'text-tools',
    subcluster: 'Writing and Publishing Tools'
  }
];

export function getTagBySlug(slug: string): Tag | undefined {
  return tags.find(tag => tag.slug === slug);
}

export function getAllTagSlugs(): string[] {
  return tags.map(tag => tag.slug);
}

export function getRelatedTagObjects(tagSlugs: string[]): Tag[] {
  return tagSlugs
    .map(slug => getTagBySlug(slug))
    .filter((tag): tag is Tag => tag !== undefined);
}

export function getTagsForCategory(categorySlug: string): Tag[] {
  return tags.filter(tag => tag.categorySlug === categorySlug);
}
