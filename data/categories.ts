export interface Category {
  slug: string;
  name: string;
  shortDescription: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  relatedCategories: string[];
  primaryTags: string[];
  subclusters: string[];
  pillarCopy: {
    whatThisSolves: string;
    whoItsFor: string[];
    keyBenefits: string[];
  };
}

export const categories: Category[] = [
  {
    slug: 'text-tools',
    name: 'Text Tools',
    shortDescription: 'Format, clean, and transform text with powerful utilities for content creators and writers',
    intro: 'Text tools help you format, clean, and transform text content for web publishing, social media, documentation, and content creation. These browser-based utilities handle common text manipulation tasks including removing formatting, fixing spacing issues, converting text cases, and generating styled Unicode text. All processing happens locally in your browser for instant results and complete privacy.',
    seoTitle: 'Text Tools – OneToolFix',
    seoDescription: 'Format, clean, and transform text with powerful browser-based utilities. Remove markdown, fix spacing, convert cases, and generate Unicode text styles instantly without installation.',
    h1: 'Text Formatting and Manipulation Tools',
    relatedCategories: ['code-tools', 'ai-text-tools', 'seo-tools'],
    primaryTags: ['text-cleanup', 'formatting', 'plain-text', 'markdown', 'writing', 'character-count'],
    subclusters: ['Text Cleanup Tools', 'Formatting Tools', 'Writing and Publishing Tools'],
    pillarCopy: {
      whatThisSolves: 'Text that arrives from PDFs, AI tools, copy-paste operations, and document editors is rarely publication-ready. These tools solve the common formatting problems that slow down writers, editors, and content creators: extra line breaks, markdown artifacts, duplicate lines, inconsistent spacing, and wrong letter cases.',
      whoItsFor: [
        'Content writers cleaning up AI-generated or copy-pasted text',
        'Editors preparing text for CMS platforms or email tools',
        'Developers who need plain text without markup',
        'Students formatting essays and academic content',
        'Social media managers working within character limits'
      ],
      keyBenefits: [
        'No installation or account required — works entirely in your browser',
        'Instant processing for any length of text',
        'Your data never leaves your device',
        'Works on desktop and mobile',
        'Free with no usage limits'
      ]
    }
  },
  {
    slug: 'seo-tools',
    name: 'SEO Tools',
    shortDescription: 'Optimize content and generate meta tags for better search engine visibility and rankings',
    intro: 'SEO tools help website owners and digital marketers optimize content for search engines and improve search visibility. Generate properly formatted meta tags, check title and description lengths, preview Open Graph tags for social sharing, and create schema markup for rich snippets. These utilities ensure your web pages follow SEO best practices and display correctly in search results and social media platforms.',
    seoTitle: 'SEO Tools – OneToolFix',
    seoDescription: 'Optimize web content for search engines with free browser-based SEO utilities. Generate meta tags, validate title lengths, create schema markup, and preview Open Graph tags instantly.',
    h1: 'Search Engine Optimization Tools',
    relatedCategories: ['web-tools', 'text-tools', 'code-tools'],
    primaryTags: ['seo', 'on-page-seo', 'technical-seo', 'meta-tags', 'title-tag', 'schema', 'open-graph', 'structured-data'],
    subclusters: ['SEO Meta Tools', 'Technical SEO Tools', 'Schema and Structured Data Tools'],
    pillarCopy: {
      whatThisSolves: 'Getting every SEO element right across a website requires generating dozens of meta tags, validating character lengths, building schema markup, and previewing how pages look in search results. These tools eliminate the guesswork and make it fast to implement correct SEO signals on every page.',
      whoItsFor: [
        'SEO professionals auditing and optimizing websites',
        'Content marketers generating meta tags for blog posts',
        'Web developers implementing technical SEO requirements',
        'Business owners managing their own site SEO',
        'Agencies handling SEO for multiple clients'
      ],
      keyBenefits: [
        'Generate schema markup without writing JSON-LD by hand',
        'Instantly validate title and meta description lengths',
        'Preview social media cards before publishing',
        'Create robots.txt, canonical, and sitemap files correctly',
        'All tools free with no account or installation needed'
      ]
    }
  },
  {
    slug: 'data-tools',
    name: 'Data Tools',
    shortDescription: 'Convert, validate, and transform structured data formats for development and automation workflows',
    intro: 'Data tools help developers and analysts convert, validate, format, and inspect structured data such as JSON, CSV, XML, YAML, URLs, and encoded strings. These utilities are useful for APIs, web development, data cleanup, automation workflows, and debugging.',
    seoTitle: 'Data Conversion Tools – OneToolFix',
    seoDescription: 'Convert, validate, and format structured data with browser-based utilities. Transform JSON, CSV, XML, YAML formats. Encode Base64, parse URLs, and debug API responses instantly.',
    h1: 'Data Conversion and Validation Tools',
    relatedCategories: ['code-tools', 'web-tools', 'text-tools'],
    primaryTags: ['json', 'csv', 'data-conversion', 'encoding', 'base64', 'developer'],
    subclusters: ['JSON Tools', 'CSV and Spreadsheet Tools', 'Data Conversion Tools', 'Encoding Tools'],
    pillarCopy: {
      whatThisSolves: 'Real-world data comes in inconsistent formats. APIs return JSON that needs formatting or validation. Spreadsheets export CSV that needs conversion. Configuration files use YAML but your app needs JSON. These tools handle every common data transformation without requiring a code editor or local development environment.',
      whoItsFor: [
        'Developers debugging API responses and data structures',
        'Data analysts converting between formats for analysis',
        'DevOps engineers working with config files',
        'QA engineers validating data formats and structures',
        'Product managers inspecting data exports'
      ],
      keyBenefits: [
        'Convert between JSON, CSV, XML, YAML, and more instantly',
        'Validate data syntax before using it in production',
        'Encode and decode Base64 and URL strings',
        'Format data for readability or compress for efficiency',
        'All processing happens client-side for data privacy'
      ]
    }
  },
  {
    slug: 'code-tools',
    name: 'Code Tools',
    shortDescription: 'Format, validate, and beautify code across multiple programming languages and frameworks',
    intro: 'Code tools help developers format, validate, and optimize code for multiple programming languages. Format JSON for readability, minify HTML and CSS for production, beautify JavaScript for maintainability, and validate code structure. These utilities integrate seamlessly into development workflows, helping ensure code quality and consistency. All processing happens in your browser for instant results without server round-trips.',
    seoTitle: 'Code Formatting Tools – OneToolFix',
    seoDescription: 'Format, validate, and beautify code with browser-based developer tools. Minify HTML/CSS/JavaScript, format JSON, validate syntax, and optimize code for production instantly.',
    h1: 'Code Formatting and Validation Tools',
    relatedCategories: ['web-tools', 'text-tools', 'ai-text-tools'],
    primaryTags: ['html', 'css', 'javascript', 'developer', 'performance', 'regex', 'encoding'],
    subclusters: ['HTML and Markup Tools', 'CSS and Styling Tools', 'Performance and Minification Tools', 'Developer Debugging Tools', 'Encoding Tools'],
    pillarCopy: {
      whatThisSolves: 'Developers constantly need to format minified code for debugging, compress code for production, convert between formats, test regex patterns, decode tokens, and generate CSS. Switching between different browser tabs and tools breaks focus. These tools put all common code operations in one fast, consistent place.',
      whoItsFor: [
        'Frontend developers formatting and minifying HTML, CSS, and JavaScript',
        'Backend developers validating and converting data formats',
        'Full-stack engineers debugging authentication tokens',
        'DevOps engineers working with regex and cron expressions',
        'UI designers generating CSS gradients, shadows, and borders'
      ],
      keyBenefits: [
        'Format or minify HTML, CSS, JavaScript, SQL, and more',
        'Test and build regex patterns with real-time feedback',
        'Decode JWT tokens and inspect authentication flows',
        'Generate CSS visually with live preview',
        'All tools free, browser-based, no installation'
      ]
    }
  },
  {
    slug: 'web-tools',
    name: 'Web Tools',
    shortDescription: 'Essential utilities for web development, debugging, and browser-based operations',
    intro: 'Web tools provide essential utilities for web development and site maintenance. Generate robots.txt files for search engine crawling, create sitemap XML files, check canonical tags for SEO, and generate redirect rules for server configuration. These tools help developers and site owners implement proper web standards, improve crawlability, and maintain clean site architecture. All utilities run in your browser and generate standards-compliant output.',
    seoTitle: 'Web Development Tools – OneToolFix',
    seoDescription: 'Essential browser-based utilities for web developers and site owners. Generate robots.txt, create XML sitemaps, validate canonical tags, and configure redirects instantly.',
    h1: 'Web Development and Maintenance Tools',
    relatedCategories: ['seo-tools', 'code-tools', 'ai-text-tools'],
    primaryTags: ['technical-seo', 'http', 'performance', 'developer', 'seo', 'encoding'],
    subclusters: ['Technical SEO Tools', 'Developer Debugging Tools'],
    pillarCopy: {
      whatThisSolves: 'Web development involves dozens of recurring technical tasks: generating configuration files, checking HTTP headers, validating redirects, analyzing SSL certificates, checking website uptime, and parsing user agents. These tools handle all of them without requiring server access, CLI tools, or external services.',
      whoItsFor: [
        'Web developers implementing technical standards and configurations',
        'Site owners managing SEO crawlability and accessibility',
        'SEO specialists auditing technical site health',
        'DevOps engineers managing server configuration',
        'QA teams checking redirects, headers, and SSL status'
      ],
      keyBenefits: [
        'Generate standards-compliant robots.txt and sitemap files',
        'Check HTTP headers, SSL status, and redirect chains',
        'Validate canonical tags and URL structures',
        'Generate server redirect rules for Apache and Nginx',
        'All tools browser-based with no external dependencies'
      ]
    }
  },
  {
    slug: 'ai-text-tools',
    name: 'AI Text Tools',
    shortDescription: 'Tools designed to clean, format, and optimize AI-generated text from systems like ChatGPT, Claude, Gemini, and other AI assistants',
    intro: 'AI Text Tools help you clean, format, and optimize content generated by AI systems like ChatGPT, Claude, Gemini, and other AI assistants. These specialized utilities remove markdown formatting artifacts, fix spacing issues, normalize paragraph structure, and convert AI output into clean, publication-ready text. Essential for preparing AI-generated content for emails, documents, blog posts, and professional communications. All processing happens instantly in your browser with complete privacy.',
    seoTitle: 'AI Text Tools - Clean and Format AI-Generated Content – OneToolFix',
    seoDescription: 'Clean and format AI-generated text from ChatGPT, Claude, and other AI tools. Remove markdown formatting, fix spacing, normalize paragraphs, and prepare AI content for publishing instantly.',
    h1: 'AI Text Cleaning and Formatting Tools',
    relatedCategories: ['text-tools', 'web-tools', 'code-tools'],
    primaryTags: ['ai', 'chatgpt', 'text-cleanup', 'markdown', 'plain-text', 'formatting'],
    subclusters: ['AI Text Cleanup Tools'],
    pillarCopy: {
      whatThisSolves: 'AI writing assistants produce text formatted with markdown: asterisks for bold, hash symbols for headers, dashes for bullet points. When you paste that output into an email, CMS, or document, the formatting breaks. These tools strip AI formatting artifacts and normalize the text so it looks clean in any context.',
      whoItsFor: [
        'Content creators using AI writing tools for drafts',
        'Marketing teams preparing AI copy for campaigns',
        'Students cleaning up AI-generated research content',
        'Professionals using ChatGPT or Claude for work documents',
        'Social media managers repurposing AI content across platforms'
      ],
      keyBenefits: [
        'Remove markdown formatting artifacts instantly',
        'Fix paragraph spacing and structure from AI output',
        'Clean bullet points, headers, and code block formatting',
        'Convert AI text to plain text for any platform',
        'All processing private and browser-based'
      ]
    }
  }
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(cat => cat.slug === slug);
}

export function getRelatedCategories(categorySlug: string): Category[] {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return [];

  return category.relatedCategories
    .map(slug => getCategoryBySlug(slug))
    .filter((cat): cat is Category => cat !== undefined);
}
