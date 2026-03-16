export interface LongTailData {
  whatItDoes: string;
  howToUse: string[];
  example: {
    title: string;
    description: string;
  };
  whyUseful: string[];
  mainToolName: string;
  mainToolSlug: string;
}

export interface Tool {
  slug: string;
  name: string;
  shortDescription: string;
  categorySlug: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  keywords: string[];
  relatedTools: string[];
  tags: string[];
  updatedAt?: string;
  longTailData?: LongTailData;
}

export const tools: Tool[] = [
  {
    slug: 'remove-markdown-formatting',
    name: 'Remove Markdown Formatting',
    shortDescription: 'Strip markdown syntax and convert to plain text instantly',
    categorySlug: 'text-tools',
    seoTitle: 'Remove Markdown Formatting - Convert to Plain Text',
    seoDescription: 'Remove markdown formatting and convert to clean plain text. Strip asterisks, brackets, headers, and syntax for publishing or content reuse.',
    h1: 'Strip Markdown Syntax and Convert to Plain Text',
    intro: 'Remove markdown formatting from text by stripping all markdown syntax including headers, bold, italic, links, lists, and code blocks. Perfect for converting markdown documents to plain text for use in platforms that do not support markdown or when you need clean text without formatting.',
    keywords: ['remove markdown', 'strip markdown', 'markdown to text', 'plain text converter', 'markdown remover'],
    relatedTools: ['smart-quote-converter', 'remove-line-breaks'],
    tags: ['markdown', 'plain-text', 'formatting', 'cleanup', 'text-cleanup', 'writer']
  },
  {
    slug: 'smart-quote-converter',
    name: 'Smart Quote Converter',
    shortDescription: 'Convert between straight and curly quotes automatically',
    categorySlug: 'text-tools',
    seoTitle: 'Smart Quote Converter - Curly and Straight Quotes',
    seoDescription: 'Convert straight quotes to curly smart quotes or vice versa. Fix quote formatting for professional typography or code compatibility.',
    h1: 'Convert Between Straight and Curly Smart Quotes',
    intro: 'Convert between straight quotes and typographically correct curly smart quotes. Use curly quotes for professional publishing and proper typography, or convert to straight quotes for code, data files, and technical documentation where curly quotes cause problems.',
    keywords: ['smart quotes', 'curly quotes', 'straight quotes', 'quote converter', 'typography'],
    relatedTools: ['remove-markdown-formatting', 'text-case-converter'],
    tags: ['typography', 'quotes', 'formatting', 'text-cleanup', 'writer', 'publishing']
  },
  {
    slug: 'meta-tag-generator',
    name: 'Meta Tag Generator',
    shortDescription: 'Generate SEO-optimized meta tags for web pages',
    categorySlug: 'seo-tools',
    seoTitle: 'Meta Tag Generator - Create SEO Meta Tags',
    seoDescription: 'Generate properly formatted meta tags for SEO including title, description, and keywords. Optimize web pages for search engines with correct meta tags.',
    h1: 'Generate SEO Meta Tags for Web Pages',
    intro: 'Create properly formatted HTML meta tags for search engine optimization including title tags, meta descriptions, keywords, viewport settings, and character encoding. Ensure your web pages have the correct meta tags to improve search visibility and display correctly across devices and browsers.',
    keywords: ['meta tags', 'meta tag generator', 'seo meta tags', 'html meta tags', 'title tag'],
    relatedTools: ['title-tag-length-checker', 'meta-description-length-checker', 'open-graph-tag-preview'],
    tags: ['seo', 'metadata', 'html', 'on-page-seo', 'meta-tags', 'marketing']
  },
  {
    slug: 'title-tag-length-checker',
    name: 'Title Tag Length Checker',
    shortDescription: 'Check if title tags meet SEO length requirements',
    categorySlug: 'seo-tools',
    seoTitle: 'Title Tag Length Checker - SEO Title Validator',
    seoDescription: 'Check title tag length for SEO compliance. Ensure titles fit in search results without truncation using character and pixel width validation.',
    h1: 'Validate Title Tag Length for SEO',
    intro: 'Check whether HTML title tags meet search engine length requirements by counting characters and estimating pixel width. Search engines like Google typically display 50-60 characters of title tags in results. This tool helps ensure your titles display fully without truncation while remaining concise and effective.',
    keywords: ['title tag length', 'seo title checker', 'title tag validator', 'google title length', 'title character count'],
    relatedTools: ['meta-tag-generator', 'meta-description-length-checker', 'open-graph-tag-preview'],
    tags: ['seo', 'title-tag', 'metadata', 'on-page-seo', 'search', 'character-count']
  },
  {
    slug: 'meta-description-length-checker',
    name: 'Meta Description Length Checker',
    shortDescription: 'Verify meta description length for search results',
    categorySlug: 'seo-tools',
    seoTitle: 'Meta Description Length Checker - SEO Validator',
    seoDescription: 'Check meta description length to ensure it displays fully in search results. Validate character count for optimal search engine display.',
    h1: 'Check Meta Description Length for SEO',
    intro: 'Verify that meta descriptions meet search engine length guidelines by counting characters and checking against recommended limits. Search engines typically display 150-160 characters of meta descriptions in search results. Longer descriptions get truncated, potentially cutting off important information or calls to action.',
    keywords: ['meta description length', 'description checker', 'seo description', 'meta description validator', 'character counter'],
    relatedTools: ['meta-tag-generator', 'title-tag-length-checker', 'open-graph-tag-preview'],
    tags: ['seo', 'metadata', 'meta-tags', 'on-page-seo', 'character-count', 'search']
  },
  {
    slug: 'open-graph-tag-preview',
    name: 'Open Graph Tag Preview',
    shortDescription: 'Preview how pages appear when shared on social media',
    categorySlug: 'seo-tools',
    seoTitle: 'Open Graph Tag Preview - Social Media Preview Tool',
    seoDescription: 'Preview Open Graph tags and see how web pages appear when shared on Facebook, Twitter, and LinkedIn. Optimize social media appearance.',
    h1: 'Preview Open Graph Tags for Social Sharing',
    intro: 'Preview how web pages appear when shared on social media platforms including Facebook, Twitter, and LinkedIn by visualizing Open Graph and Twitter Card tags. Generate and test og:title, og:description, og:image, and other meta tags to ensure your content displays attractively when shared, improving click-through rates and engagement.',
    keywords: ['open graph', 'og tags', 'social media preview', 'facebook preview', 'twitter cards'],
    relatedTools: ['meta-tag-generator', 'title-tag-length-checker', 'meta-description-length-checker'],
    tags: ['seo', 'social-media', 'open-graph', 'metadata', 'marketing', 'preview']
  },
  {
    slug: 'robots-meta-tag-generator',
    name: 'Robots Meta Tag Generator',
    shortDescription: 'Generate robots meta tags for controlling search engine crawling',
    categorySlug: 'seo-tools',
    seoTitle: 'Robots Meta Tag Generator - Control Search Engine Indexing',
    seoDescription: 'Generate robots meta tags to control how search engines crawl and index your pages. Create noindex, nofollow, and other robots directives.',
    h1: 'Generate Robots Meta Tags for SEO Control',
    intro: 'Create robots meta tags that control search engine crawling and indexing behavior at the page level. Generate noindex, nofollow, noarchive, and other directives to manage which pages appear in search results and how search engines interact with your content.',
    keywords: ['robots meta tag', 'noindex', 'nofollow', 'meta robots', 'search engine crawling'],
    relatedTools: ['meta-tag-generator', 'canonical-tag-generator', 'sitemap-xml-helper'],
    tags: ['seo', 'crawling', 'indexing', 'metadata', 'technical-seo', 'robots']
  },
  {
    slug: 'canonical-tag-generator',
    name: 'Canonical Tag Generator',
    shortDescription: 'Generate canonical link tags to prevent duplicate content',
    categorySlug: 'seo-tools',
    seoTitle: 'Canonical Tag Generator - Prevent Duplicate Content Issues',
    seoDescription: 'Generate canonical link tags to specify preferred URLs and prevent duplicate content penalties. Create rel="canonical" tags for SEO.',
    h1: 'Generate Canonical Tags for Duplicate Content Management',
    intro: 'Create canonical link tags that tell search engines which URL is the preferred version when multiple pages have similar content. Generate proper rel="canonical" tags to consolidate ranking signals, prevent duplicate content penalties, and manage URL parameters, pagination, and content syndication.',
    keywords: ['canonical tag', 'rel canonical', 'duplicate content', 'canonical url', 'seo canonical'],
    relatedTools: ['meta-tag-generator', 'robots-meta-tag-generator', 'redirect-rule-generator'],
    tags: ['seo', 'canonical', 'duplicate-content', 'technical-seo', 'html', 'indexing']
  },
  {
    slug: 'json-validator',
    name: 'JSON Validator',
    shortDescription: 'Validate JSON syntax and check whether input is properly structured',
    categorySlug: 'data-tools',
    seoTitle: 'JSON Validator - Validate JSON Online',
    seoDescription: 'Validate JSON online, detect syntax issues, and check JSON structure instantly.',
    h1: 'Validate JSON Online',
    intro: 'Paste JSON to check whether it is valid and properly structured.',
    keywords: ['json validator', 'validate json', 'json syntax checker', 'json validation', 'check json'],
    relatedTools: ['json-formatter', 'json-minifier', 'json-to-csv-converter'],
    tags: ['json', 'data', 'developer', 'validator', 'syntax-checker', 'api']
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    shortDescription: 'Beautify and format JSON data for readability',
    categorySlug: 'data-tools',
    seoTitle: 'JSON Formatter - Format and Beautify JSON',
    seoDescription: 'Format and beautify JSON online for better readability and debugging.',
    h1: 'Format JSON for Readability',
    intro: 'Paste JSON and format it with clean indentation.',
    keywords: ['json formatter', 'beautify json', 'format json', 'json pretty print', 'json beautifier'],
    relatedTools: ['json-validator', 'json-minifier', 'csv-to-json-converter'],
    tags: ['json', 'data', 'developer', 'formatter', 'beautifier', 'api']
  },
  {
    slug: 'json-minifier',
    name: 'JSON Minifier',
    shortDescription: 'Minify JSON by removing extra whitespace',
    categorySlug: 'data-tools',
    seoTitle: 'JSON Minifier - Compress JSON Online',
    seoDescription: 'Minify JSON online by removing spaces and line breaks.',
    h1: 'Minify JSON Online',
    intro: 'Compress JSON by removing extra whitespace while preserving structure.',
    keywords: ['json minifier', 'minify json', 'compress json', 'json compressor', 'json optimizer'],
    relatedTools: ['json-formatter', 'json-validator', 'xml-formatter'],
    tags: ['json', 'data', 'developer', 'minifier', 'compression', 'api']
  },
  {
    slug: 'csv-to-json-converter',
    name: 'CSV to JSON Converter',
    shortDescription: 'Convert CSV rows into JSON data',
    categorySlug: 'data-tools',
    seoTitle: 'CSV to JSON Converter - Convert CSV to JSON',
    seoDescription: 'Convert CSV to JSON online for APIs, data processing, and development workflows.',
    h1: 'Convert CSV to JSON',
    intro: 'Paste CSV data and transform it into JSON.',
    keywords: ['csv to json', 'convert csv', 'csv json converter', 'csv parser', 'csv transformation'],
    relatedTools: ['json-to-csv-converter', 'json-formatter', 'json-validator'],
    tags: ['csv', 'json', 'data', 'converter', 'developer', 'data-conversion']
  },
  {
    slug: 'json-to-csv-converter',
    name: 'JSON to CSV Converter',
    shortDescription: 'Convert JSON arrays into CSV format',
    categorySlug: 'data-tools',
    seoTitle: 'JSON to CSV Converter - Convert JSON to CSV',
    seoDescription: 'Convert JSON to CSV online for spreadsheets and exports.',
    h1: 'Convert JSON to CSV',
    intro: 'Paste JSON data and convert it into CSV format.',
    keywords: ['json to csv', 'convert json', 'json csv converter', 'json export', 'csv export'],
    relatedTools: ['csv-to-json-converter', 'json-formatter', 'xml-to-json-converter'],
    tags: ['json', 'csv', 'data', 'converter', 'developer', 'data-conversion']
  },
  {
    slug: 'xml-formatter',
    name: 'XML Formatter',
    shortDescription: 'Beautify XML with clean indentation',
    categorySlug: 'data-tools',
    seoTitle: 'XML Formatter - Format and Beautify XML',
    seoDescription: 'Format XML online for readability and debugging.',
    h1: 'Format XML Online',
    intro: 'Paste XML and format it with readable indentation.',
    keywords: ['xml formatter', 'format xml', 'beautify xml', 'xml pretty print', 'xml beautifier'],
    relatedTools: ['xml-to-json-converter', 'json-formatter', 'json-minifier'],
    tags: ['xml', 'data', 'developer', 'formatter', 'markup', 'syntax']
  },
  {
    slug: 'xml-to-json-converter',
    name: 'XML to JSON Converter',
    shortDescription: 'Transform XML structures into JSON',
    categorySlug: 'data-tools',
    seoTitle: 'XML to JSON Converter - Convert XML to JSON',
    seoDescription: 'Convert XML to JSON online for easier parsing and development use.',
    h1: 'Convert XML to JSON',
    intro: 'Paste XML and transform it into JSON output.',
    keywords: ['xml to json', 'convert xml', 'xml json converter', 'xml parser', 'xml transformation'],
    relatedTools: ['json-to-csv-converter', 'xml-formatter', 'yaml-to-json-converter'],
    tags: ['xml', 'json', 'data', 'converter', 'developer', 'data-conversion']
  },
  {
    slug: 'yaml-to-json-converter',
    name: 'YAML to JSON Converter',
    shortDescription: 'Convert YAML configuration content into JSON',
    categorySlug: 'data-tools',
    seoTitle: 'YAML to JSON Converter - Convert YAML to JSON',
    seoDescription: 'Convert YAML to JSON online for config files and development workflows.',
    h1: 'Convert YAML to JSON',
    intro: 'Paste YAML content and convert it into JSON.',
    keywords: ['yaml to json', 'convert yaml', 'yaml json converter', 'yaml parser', 'config converter'],
    relatedTools: ['json-to-yaml-converter', 'json-formatter', 'xml-to-json-converter'],
    tags: ['yaml', 'json', 'data', 'converter', 'developer', 'config']
  },
  {
    slug: 'json-to-yaml-converter',
    name: 'JSON to YAML Converter',
    shortDescription: 'Convert JSON data into YAML format',
    categorySlug: 'data-tools',
    seoTitle: 'JSON to YAML Converter - Convert JSON to YAML',
    seoDescription: 'Convert JSON to YAML online for configuration files and development workflows.',
    h1: 'Convert JSON to YAML',
    intro: 'Paste JSON data and convert it into YAML format.',
    keywords: ['json to yaml', 'convert json', 'json yaml converter', 'yaml generator', 'config generator'],
    relatedTools: ['yaml-to-json-converter', 'json-formatter', 'json-validator'],
    tags: ['json', 'yaml', 'data', 'converter', 'developer', 'config']
  },
  {
    slug: 'timestamp-converter',
    name: 'Timestamp Converter',
    shortDescription: 'Convert Unix timestamps to readable dates and vice versa',
    categorySlug: 'data-tools',
    seoTitle: 'Timestamp Converter - Convert Unix Timestamps',
    seoDescription: 'Convert Unix timestamps to human-readable dates and dates to timestamps online.',
    h1: 'Convert Unix Timestamps to Dates',
    intro: 'Convert between Unix timestamps and readable date formats instantly.',
    keywords: ['timestamp converter', 'unix timestamp', 'epoch converter', 'timestamp to date', 'date to timestamp'],
    relatedTools: ['url-query-parser', 'json-formatter', 'base64-encoder-decoder'],
    tags: ['timestamp', 'date', 'developer', 'converter', 'unix', 'time']
  },
  {
    slug: 'url-query-parser',
    name: 'URL Query Parser',
    shortDescription: 'Extract and inspect URL parameters quickly',
    categorySlug: 'data-tools',
    seoTitle: 'URL Query Parser - Parse URL Parameters',
    seoDescription: 'Parse URL query strings online and inspect parameters easily.',
    h1: 'Parse URL Query Parameters',
    intro: 'Paste a URL and extract query string parameters.',
    keywords: ['url parser', 'query string parser', 'url parameters', 'parse url', 'query parser'],
    relatedTools: ['base64-encoder-decoder', 'json-formatter', 'csv-to-json-converter'],
    tags: ['url', 'query', 'developer', 'parser', 'http', 'api']
  },
  {
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder / Decoder',
    shortDescription: 'Encode plain text to Base64 or decode Base64 to text',
    categorySlug: 'data-tools',
    seoTitle: 'Base64 Encoder Decoder - Encode and Decode Base64',
    seoDescription: 'Encode and decode Base64 strings online instantly.',
    h1: 'Encode and Decode Base64',
    intro: 'Convert plain text to Base64 and decode Base64 back to readable text.',
    keywords: ['base64 encoder', 'base64 decoder', 'encode base64', 'decode base64', 'base64 converter'],
    relatedTools: ['url-query-parser', 'json-formatter', 'text-case-converter'],
    tags: ['base64', 'encoding', 'developer', 'converter', 'binary', 'api']
  },
  {
    slug: 'json-beautifier',
    name: 'JSON Beautifier',
    shortDescription: 'Format JSON with custom indentation and spacing',
    categorySlug: 'data-tools',
    seoTitle: 'JSON Beautifier - Format JSON with Custom Indentation',
    seoDescription: 'Beautify and format JSON with custom indentation settings for improved readability.',
    h1: 'Beautify JSON with Custom Formatting',
    intro: 'Format and beautify JSON data with adjustable indentation for better code review and readability.',
    keywords: ['json beautifier', 'json formatter', 'beautify json', 'format json', 'json pretty print'],
    relatedTools: ['json-formatter', 'json-validator', 'json-minifier'],
    tags: ['json', 'data', 'developer', 'formatter', 'beautifier', 'api']
  },
  {
    slug: 'json-diff-tool',
    name: 'JSON Diff Tool',
    shortDescription: 'Compare two JSON objects and highlight differences',
    categorySlug: 'data-tools',
    seoTitle: 'JSON Diff Tool - Compare JSON Objects',
    seoDescription: 'Compare two JSON objects and see the differences with added, removed, and modified values highlighted.',
    h1: 'Compare JSON Objects and Find Differences',
    intro: 'Compare two JSON objects side by side and visualize the differences between them with clear highlighting.',
    keywords: ['json diff', 'json compare', 'compare json', 'json difference', 'json comparison tool'],
    relatedTools: ['json-validator', 'json-formatter', 'json-beautifier'],
    tags: ['json', 'data', 'developer', 'diff', 'comparison', 'api']
  },
  {
    slug: 'xml-validator',
    name: 'XML Validator',
    shortDescription: 'Validate XML structure and check for syntax errors',
    categorySlug: 'data-tools',
    seoTitle: 'XML Validator - Validate XML Syntax and Structure',
    seoDescription: 'Validate XML documents for syntax errors and check well-formedness instantly.',
    h1: 'Validate XML Documents',
    intro: 'Check XML documents for parsing errors and validate the structure to ensure well-formedness.',
    keywords: ['xml validator', 'validate xml', 'xml syntax checker', 'xml parser', 'check xml'],
    relatedTools: ['xml-formatter', 'xml-to-json-converter', 'json-validator'],
    tags: ['xml', 'data', 'developer', 'validator', 'syntax-checker', 'markup']
  },
  {
    slug: 'csv-formatter',
    name: 'CSV Formatter',
    shortDescription: 'Format and normalize CSV data with proper structure',
    categorySlug: 'data-tools',
    seoTitle: 'CSV Formatter - Format and Normalize CSV Data',
    seoDescription: 'Format CSV data with proper quoting and structure for clean, normalized output.',
    h1: 'Format CSV Data',
    intro: 'Clean and normalize CSV data with proper field quoting and consistent row structure.',
    keywords: ['csv formatter', 'format csv', 'csv cleaner', 'normalize csv', 'csv tool'],
    relatedTools: ['csv-cleaner', 'csv-column-extractor', 'csv-to-json-converter'],
    tags: ['csv', 'data', 'developer', 'formatter', 'spreadsheet', 'data-cleanup']
  },
  {
    slug: 'csv-cleaner',
    name: 'CSV Cleaner',
    shortDescription: 'Remove empty rows and trim whitespace from CSV data',
    categorySlug: 'data-tools',
    seoTitle: 'CSV Cleaner - Clean and Normalize CSV Data',
    seoDescription: 'Clean CSV data by removing empty rows, trimming whitespace, and normalizing delimiters.',
    h1: 'Clean CSV Data',
    intro: 'Remove empty rows, trim extra spaces, and normalize CSV data for better data quality.',
    keywords: ['csv cleaner', 'clean csv', 'csv trim', 'remove empty rows', 'csv normalize'],
    relatedTools: ['csv-formatter', 'csv-column-extractor', 'csv-to-json-converter'],
    tags: ['csv', 'data', 'developer', 'cleanup', 'spreadsheet', 'data-cleanup']
  },
  {
    slug: 'csv-column-extractor',
    name: 'CSV Column Extractor',
    shortDescription: 'Extract selected columns from CSV data',
    categorySlug: 'data-tools',
    seoTitle: 'CSV Column Extractor - Extract CSV Columns',
    seoDescription: 'Select and extract specific columns from CSV data to create filtered output.',
    h1: 'Extract Columns from CSV',
    intro: 'Choose which columns to keep from your CSV data and create a filtered output with only selected columns.',
    keywords: ['csv column extractor', 'extract csv columns', 'csv filter', 'select csv columns', 'csv tool'],
    relatedTools: ['csv-formatter', 'csv-cleaner', 'csv-to-json-converter'],
    tags: ['csv', 'data', 'developer', 'extractor', 'spreadsheet', 'columns']
  },
  {
    slug: 'json-key-sorter',
    name: 'JSON Key Sorter',
    shortDescription: 'Sort JSON object keys alphabetically',
    categorySlug: 'data-tools',
    seoTitle: 'JSON Key Sorter - Sort JSON Keys Alphabetically',
    seoDescription: 'Sort JSON object keys in alphabetical order at all nesting levels for consistent formatting.',
    h1: 'Sort JSON Keys Alphabetically',
    intro: 'Organize JSON object properties in alphabetical order at all nesting levels for better readability.',
    keywords: ['json key sorter', 'sort json keys', 'alphabetize json', 'organize json', 'json formatter'],
    relatedTools: ['json-beautifier', 'json-formatter', 'json-validator'],
    tags: ['json', 'data', 'developer', 'sorter', 'formatter', 'api']
  },
  {
    slug: 'json-path-finder',
    name: 'JSON Path Finder',
    shortDescription: 'Extract values from JSON using path notation',
    categorySlug: 'data-tools',
    seoTitle: 'JSON Path Finder - Query JSON with Path Notation',
    seoDescription: 'Extract values from JSON data using dot notation paths like user.address.city or items[0].name.',
    h1: 'Find Values in JSON with Path Queries',
    intro: 'Query JSON data using simple dot notation paths to extract specific values from nested structures.',
    keywords: ['json path finder', 'json query', 'json path', 'query json', 'json navigator'],
    relatedTools: ['json-validator', 'json-formatter', 'json-beautifier'],
    tags: ['json', 'data', 'developer', 'query', 'path', 'api']
  },
  {
    slug: 'base64-encoder',
    name: 'Base64 Encoder',
    shortDescription: 'Convert plain text to Base64 format',
    categorySlug: 'data-tools',
    seoTitle: 'Base64 Encoder - Encode Text to Base64',
    seoDescription: 'Encode plain text to Base64 format instantly in your browser.',
    h1: 'Encode Text to Base64',
    intro: 'Convert plain text strings into Base64 encoded format for data transmission and storage.',
    keywords: ['base64 encoder', 'encode base64', 'text to base64', 'base64 convert', 'base64 tool'],
    relatedTools: ['base64-decoder', 'base64-encoder-decoder', 'url-query-parser'],
    tags: ['base64', 'encoding', 'developer', 'converter', 'binary', 'api']
  },
  {
    slug: 'base64-decoder',
    name: 'Base64 Decoder',
    shortDescription: 'Decode Base64 strings back to plain text',
    categorySlug: 'data-tools',
    seoTitle: 'Base64 Decoder - Decode Base64 to Text',
    seoDescription: 'Decode Base64 encoded strings back to readable plain text instantly.',
    h1: 'Decode Base64 to Text',
    intro: 'Convert Base64 encoded strings back into readable plain text format.',
    keywords: ['base64 decoder', 'decode base64', 'base64 to text', 'base64 convert', 'base64 tool'],
    relatedTools: ['base64-encoder', 'base64-encoder-decoder', 'url-query-parser'],
    tags: ['base64', 'encoding', 'developer', 'converter', 'binary', 'api']
  },
  {
    slug: 'data-table-generator',
    name: 'Data Table Generator',
    shortDescription: 'Convert CSV or JSON data into HTML tables',
    categorySlug: 'data-tools',
    seoTitle: 'Data Table Generator - Convert Data to HTML Tables',
    seoDescription: 'Generate HTML table markup from CSV or JSON array data instantly.',
    h1: 'Generate HTML Tables from Data',
    intro: 'Convert structured CSV or JSON data into clean HTML table markup for web pages.',
    keywords: ['table generator', 'html table', 'csv to table', 'json to table', 'data table'],
    relatedTools: ['csv-formatter', 'json-formatter', 'csv-to-json-converter'],
    tags: ['csv', 'json', 'html', 'table', 'data', 'generator']
  },
  {
    slug: 'html-minifier',
    name: 'HTML Minifier',
    shortDescription: 'Compress HTML code to reduce file size and load time',
    categorySlug: 'code-tools',
    seoTitle: 'HTML Minifier - Compress HTML for Production',
    seoDescription: 'Minify HTML code by removing whitespace and comments. Reduce HTML file size for faster page loads and better performance.',
    h1: 'Minify HTML for Faster Page Loads',
    intro: 'Compress HTML code by removing unnecessary whitespace, comments, and optional tags while preserving functionality. Minified HTML reduces file sizes, decreases bandwidth usage, and improves page load times. Essential for optimizing websites for production deployment and improving Core Web Vitals scores.',
    keywords: ['html minifier', 'minify html', 'compress html', 'html optimization', 'reduce html size'],
    relatedTools: ['css-minifier', 'javascript-formatter', 'json-formatter'],
    tags: ['html', 'minifier', 'compression', 'developer', 'performance', 'web']
  },
  {
    slug: 'css-minifier',
    name: 'CSS Minifier',
    shortDescription: 'Minify CSS code for production deployment',
    categorySlug: 'code-tools',
    seoTitle: 'CSS Minifier - Compress CSS for Production',
    seoDescription: 'Minify CSS stylesheets by removing whitespace and comments. Reduce CSS file size for faster page loads and optimized delivery.',
    h1: 'Compress CSS for Production Use',
    intro: 'Minify CSS stylesheets by removing whitespace, comments, and unnecessary characters while maintaining functionality. Compressed CSS files load faster, consume less bandwidth, and improve website performance. Critical for production deployment and achieving optimal page speed scores.',
    keywords: ['css minifier', 'minify css', 'compress css', 'css optimization', 'reduce css size'],
    relatedTools: ['html-minifier', 'javascript-formatter', 'json-formatter'],
    tags: ['css', 'minifier', 'compression', 'developer', 'performance', 'web']
  },
  {
    slug: 'javascript-formatter',
    name: 'JavaScript Formatter',
    shortDescription: 'Format and beautify JavaScript code for readability',
    categorySlug: 'code-tools',
    seoTitle: 'JavaScript Formatter - Beautify JS Code Online',
    seoDescription: 'Format JavaScript code with proper indentation and structure. Beautify minified JS for better readability and debugging.',
    h1: 'Format JavaScript for Better Readability',
    intro: 'Format JavaScript code with proper indentation, spacing, and structure to improve readability and maintainability. Beautify minified or compressed JavaScript to make it easier to understand and debug. Essential for code reviews, learning from third-party code, and maintaining consistent code style across projects.',
    keywords: ['javascript formatter', 'js beautifier', 'format javascript', 'beautify js', 'js pretty print'],
    relatedTools: ['json-formatter', 'html-minifier', 'css-minifier'],
    tags: ['javascript', 'js', 'developer', 'formatter', 'beautifier', 'code']
  },
  {
    slug: 'html-formatter',
    name: 'HTML Formatter',
    shortDescription: 'Format and beautify HTML code for readability',
    categorySlug: 'code-tools',
    seoTitle: 'HTML Formatter - Beautify HTML Code Online',
    seoDescription: 'Format HTML markup with proper indentation and structure. Beautify minified HTML for better readability and debugging.',
    h1: 'Format HTML for Better Readability',
    intro: 'Format HTML code with proper indentation, spacing, and structure to improve readability and maintainability. Beautify minified or compressed HTML to make it easier to understand and debug. Essential for code reviews, debugging production code, and maintaining consistent markup style.',
    keywords: ['html formatter', 'html beautifier', 'format html', 'beautify html', 'html pretty print'],
    relatedTools: ['html-minifier', 'css-formatter', 'javascript-formatter'],
    tags: ['html', 'developer', 'formatter', 'beautifier', 'markup', 'code']
  },
  {
    slug: 'css-formatter',
    name: 'CSS Formatter',
    shortDescription: 'Format and beautify CSS code for readability',
    categorySlug: 'code-tools',
    seoTitle: 'CSS Formatter - Beautify CSS Code Online',
    seoDescription: 'Format CSS stylesheets with proper indentation and structure. Beautify minified CSS for better readability and debugging.',
    h1: 'Format CSS for Better Readability',
    intro: 'Format CSS code with proper indentation, spacing, and structure to improve readability and maintainability. Beautify minified or compressed CSS to make it easier to understand and debug. Essential for code reviews, debugging production styles, and maintaining consistent stylesheet formatting.',
    keywords: ['css formatter', 'css beautifier', 'format css', 'beautify css', 'css pretty print'],
    relatedTools: ['css-minifier', 'html-formatter', 'javascript-formatter'],
    tags: ['css', 'developer', 'formatter', 'beautifier', 'styling', 'code']
  },
  {
    slug: 'js-minifier',
    name: 'JS Minifier',
    shortDescription: 'Minify JavaScript code for production deployment',
    categorySlug: 'code-tools',
    seoTitle: 'JavaScript Minifier - Compress JS for Production',
    seoDescription: 'Minify JavaScript code by removing whitespace and comments. Reduce JS file size for faster page loads and optimized delivery.',
    h1: 'Compress JavaScript for Production Use',
    intro: 'Minify JavaScript code by removing whitespace, comments, and unnecessary characters while maintaining functionality. Compressed JavaScript files load faster, consume less bandwidth, and improve website performance. Critical for production deployment and achieving optimal page speed scores.',
    keywords: ['js minifier', 'minify javascript', 'compress js', 'javascript optimization', 'reduce js size'],
    relatedTools: ['javascript-formatter', 'html-minifier', 'css-minifier'],
    tags: ['javascript', 'js', 'minifier', 'compression', 'developer', 'performance']
  },
  {
    slug: 'markdown-to-html',
    name: 'Markdown to HTML',
    shortDescription: 'Convert Markdown text to HTML markup',
    categorySlug: 'code-tools',
    seoTitle: 'Markdown to HTML Converter - Transform MD to HTML',
    seoDescription: 'Convert Markdown to HTML markup. Transform Markdown syntax into semantic HTML for web publishing and display.',
    h1: 'Convert Markdown to HTML',
    intro: 'Convert Markdown text to HTML markup, transforming simple Markdown syntax into semantic HTML elements. Ideal for publishing blog posts, documentation, and content written in Markdown format. Supports headings, lists, links, images, code blocks, and standard Markdown features.',
    keywords: ['markdown to html', 'md to html', 'convert markdown', 'markdown converter', 'markdown parser'],
    relatedTools: ['html-to-markdown', 'html-formatter', 'html-minifier'],
    tags: ['markdown', 'html', 'converter', 'developer', 'markup', 'content']
  },
  {
    slug: 'html-to-markdown',
    name: 'HTML to Markdown',
    shortDescription: 'Convert HTML markup to Markdown text',
    categorySlug: 'code-tools',
    seoTitle: 'HTML to Markdown Converter - Transform HTML to MD',
    seoDescription: 'Convert HTML to Markdown text. Transform HTML markup into simple, readable Markdown syntax for easier editing.',
    h1: 'Convert HTML to Markdown',
    intro: 'Convert HTML markup to Markdown text, transforming complex HTML into simple, readable Markdown syntax. Ideal for content migration, documentation, and simplifying HTML content for version control. Extracts semantic content while discarding presentational markup.',
    keywords: ['html to markdown', 'html to md', 'convert html', 'markdown converter', 'html parser'],
    relatedTools: ['markdown-to-html', 'html-formatter', 'html-minifier'],
    tags: ['html', 'markdown', 'converter', 'developer', 'markup', 'content']
  },
  {
    slug: 'url-encoder-decoder',
    name: 'URL Encoder/Decoder',
    shortDescription: 'Encode and decode URL strings',
    categorySlug: 'code-tools',
    seoTitle: 'URL Encoder/Decoder - Encode and Decode URLs',
    seoDescription: 'Encode text to URL-safe format and decode URL-encoded strings. Convert special characters for safe URL transmission.',
    h1: 'Encode and Decode URL Strings',
    intro: 'Encode text to URL-safe format (percent-encoding) and decode URL-encoded strings back to readable text. Essential for handling query parameters, form data, and API requests that require URL-safe character encoding. Supports bidirectional conversion for development and debugging.',
    keywords: ['url encoder', 'url decoder', 'percent encoding', 'url escape', 'encode url'],
    relatedTools: ['base64-encoder-decoder', 'html-escape-unescape', 'json-formatter'],
    tags: ['url', 'encoding', 'developer', 'converter', 'http', 'api']
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    shortDescription: 'Test and debug regular expressions',
    categorySlug: 'code-tools',
    seoTitle: 'Regex Tester - Test Regular Expressions Online',
    seoDescription: 'Test regular expressions with real-time matching and highlighting. Debug regex patterns with instant visual feedback.',
    h1: 'Test Regular Expressions',
    intro: 'Test and debug regular expressions with real-time matching, highlighting, and capture group display. Visualize how regex patterns match text, understand pattern behavior, and develop complex expressions with instant feedback. Essential for validation, parsing, and text manipulation tasks.',
    keywords: ['regex tester', 'regular expression tester', 'regex debugger', 'test regex', 'regex validator'],
    relatedTools: ['text-compare', 'url-encoder-decoder', 'json-formatter'],
    tags: ['regex', 'developer', 'pattern', 'testing', 'validation', 'code']
  },
  {
    slug: 'jwt-decoder',
    name: 'JWT Decoder',
    shortDescription: 'Decode JWT tokens instantly and inspect the header, payload, expiration, and signature structure locally in your browser',
    categorySlug: 'code-tools',
    seoTitle: 'JWT Decoder – OneToolFix',
    seoDescription: 'Decode JWT tokens instantly in your browser. Inspect header, payload, expiration time, and signature structure for debugging authentication and API tokens.',
    h1: 'JWT Decoder',
    intro: 'Decode JSON Web Tokens (JWT) to inspect their header, payload, claims, and signature structure. JWT tokens are used for authentication and authorization in web applications and APIs. This tool helps developers debug authentication flows, verify token structure, check expiration times, and understand token claims without sending sensitive data to external servers. All decoding happens locally in your browser.',
    keywords: ['jwt decoder', 'decode jwt', 'jwt token decoder', 'json web token', 'jwt inspector', 'jwt debugger'],
    relatedTools: ['base64-encoder-decoder', 'json-formatter', 'url-encoder-decoder'],
    tags: ['jwt', 'authentication', 'developer', 'token', 'security', 'api']
  },
  {
    slug: 'cron-expression-builder',
    name: 'Cron Expression Builder',
    shortDescription: 'Build cron expressions visually and get a clear human-readable schedule for common recurring tasks',
    categorySlug: 'code-tools',
    seoTitle: 'Cron Expression Builder – OneToolFix',
    seoDescription: 'Build cron expressions with a visual interface. Generate standard 5-field cron syntax for scheduling recurring tasks with human-readable explanations.',
    h1: 'Cron Expression Builder',
    intro: 'Build cron expressions using a visual interface and get human-readable schedule descriptions. Cron expressions are used by system administrators and developers to schedule recurring tasks in Unix-based systems, CI/CD pipelines, task schedulers, and automation tools. This builder generates standard 5-field cron syntax and explains exactly when your scheduled task will run, eliminating the guesswork from cron scheduling.',
    keywords: ['cron expression builder', 'cron generator', 'cron syntax', 'cron schedule', 'cron job builder', 'crontab generator'],
    relatedTools: ['regex-tester', 'timestamp-converter', 'url-encoder-decoder'],
    tags: ['cron', 'scheduling', 'developer', 'automation', 'server', 'devops']
  },
  {
    slug: 'html-escape-unescape',
    name: 'HTML Escape/Unescape',
    shortDescription: 'Escape and unescape HTML special characters',
    categorySlug: 'code-tools',
    seoTitle: 'HTML Escape/Unescape - Convert HTML Entities',
    seoDescription: 'Escape HTML special characters to entities and unescape HTML entities back to characters. Safely display HTML in web pages.',
    h1: 'Escape and Unescape HTML Characters',
    intro: 'Escape HTML special characters to their entity equivalents and unescape HTML entities back to original characters. Essential for safely displaying user-generated content, preventing XSS vulnerabilities, and making escaped HTML readable for debugging. Handles angle brackets, ampersands, quotes, and other special characters.',
    keywords: ['html escape', 'html unescape', 'html entities', 'escape html', 'html encoder'],
    relatedTools: ['html-formatter', 'url-encoder-decoder', 'html-minifier'],
    tags: ['html', 'encoding', 'developer', 'entities', 'security', 'markup']
  },
  {
    slug: 'code-beautifier',
    name: 'Code Beautifier',
    shortDescription: 'Format multiple code types in one tool',
    categorySlug: 'code-tools',
    seoTitle: 'Code Beautifier - Format HTML, CSS, JS, JSON',
    seoDescription: 'Format multiple code types including HTML, CSS, JavaScript, and JSON. Universal code formatter for all your formatting needs.',
    h1: 'Beautify Multiple Code Types',
    intro: 'Format and beautify multiple code types including HTML, CSS, JavaScript, JSON, XML, and more in one universal tool. Apply proper indentation, spacing, and structure across different languages. Ideal for developers working with multiple technologies who need quick formatting access without switching tools.',
    keywords: ['code beautifier', 'code formatter', 'format code', 'beautify code', 'multi-language formatter'],
    relatedTools: ['javascript-formatter', 'html-formatter', 'css-formatter', 'json-formatter'],
    tags: ['code', 'formatter', 'beautifier', 'developer', 'multi-language', 'syntax']
  },
  {
    slug: 'regex-generator',
    name: 'Regex Generator',
    shortDescription: 'Build common regex patterns with an intuitive interface',
    categorySlug: 'code-tools',
    seoTitle: 'Regex Generator - Build Regular Expression Patterns',
    seoDescription: 'Generate common regex patterns for emails, phone numbers, URLs, and more. Build regular expressions without memorizing complex syntax.',
    h1: 'Generate Regular Expression Patterns',
    intro: 'Build common regular expression patterns for emails, phone numbers, URLs, dates, and other frequent validation needs without memorizing complex regex syntax. This visual regex generator provides pre-built patterns for common use cases and helps you understand how regex patterns work. Essential for developers who need quick regex patterns for validation, parsing, and text matching tasks.',
    keywords: ['regex generator', 'regular expression builder', 'pattern generator', 'regex builder', 'regex helper'],
    relatedTools: ['regex-tester', 'url-encoder-decoder', 'html-escape-unescape'],
    tags: ['regex', 'developer', 'pattern', 'generator', 'validation', 'code']
  },
  {
    slug: 'color-converter',
    name: 'Color Code Converter',
    shortDescription: 'Convert between HEX, RGB, HSL color formats',
    categorySlug: 'code-tools',
    seoTitle: 'Color Code Converter - HEX, RGB, HSL Converter',
    seoDescription: 'Convert colors between HEX, RGB, and HSL formats. Live color preview and instant conversion for web design and development.',
    h1: 'Convert Color Codes Between Formats',
    intro: 'Convert color codes between HEX, RGB, and HSL formats with live preview. Essential for web designers and developers working with CSS, design systems, and color schemes. Instantly convert colors to any format you need for your project, with visual feedback to ensure accuracy. Supports all standard web color formats and provides both input and output in multiple formats simultaneously.',
    keywords: ['color converter', 'hex to rgb', 'rgb to hex', 'hsl converter', 'color code converter'],
    relatedTools: ['css-gradient-generator', 'css-box-shadow-generator', 'css-formatter'],
    tags: ['color', 'css', 'developer', 'design', 'hex', 'converter']
  },
  {
    slug: 'css-gradient-generator',
    name: 'CSS Gradient Generator',
    shortDescription: 'Create CSS gradients with visual preview and color stops',
    categorySlug: 'code-tools',
    seoTitle: 'CSS Gradient Generator - Linear and Radial Gradients',
    seoDescription: 'Generate CSS linear and radial gradients with live preview. Create beautiful color gradients with multiple color stops and copy CSS code.',
    h1: 'Generate CSS Gradients with Live Preview',
    intro: 'Create beautiful CSS gradients with multiple color stops and live preview. Generate linear and radial gradients for modern web designs, complete with all the CSS code you need. Adjust colors, angles, and positions to create the perfect gradient background for your website. Essential for web designers and frontend developers building modern, visually appealing user interfaces.',
    keywords: ['css gradient generator', 'gradient maker', 'css gradient', 'linear gradient', 'radial gradient'],
    relatedTools: ['color-converter', 'css-box-shadow-generator', 'css-border-radius-generator'],
    tags: ['css', 'gradient', 'developer', 'design', 'generator', 'styling']
  },
  {
    slug: 'css-box-shadow-generator',
    name: 'CSS Box Shadow Generator',
    shortDescription: 'Create CSS box shadows with visual preview controls',
    categorySlug: 'code-tools',
    seoTitle: 'CSS Box Shadow Generator - Visual Shadow Designer',
    seoDescription: 'Generate CSS box-shadow with visual controls for offset, blur, spread, and color. Preview shadows in real-time and copy CSS code.',
    h1: 'Generate CSS Box Shadows Visually',
    intro: 'Design CSS box shadows with intuitive visual controls for horizontal and vertical offset, blur radius, spread radius, and shadow color. Preview your shadow effect in real-time and generate the exact CSS code you need. Perfect for creating depth, elevation effects, and modern card designs. Essential for web designers implementing Material Design, card layouts, and interface depth.',
    keywords: ['css box shadow', 'box shadow generator', 'css shadow', 'shadow maker', 'css box-shadow'],
    relatedTools: ['css-gradient-generator', 'css-border-radius-generator', 'color-converter'],
    tags: ['css', 'shadow', 'developer', 'design', 'generator', 'styling']
  },
  {
    slug: 'css-border-radius-generator',
    name: 'CSS Border Radius Generator',
    shortDescription: 'Generate border-radius values for all corners',
    categorySlug: 'code-tools',
    seoTitle: 'CSS Border Radius Generator - Round Corners Visually',
    seoDescription: 'Generate CSS border-radius for all corners with visual preview. Create perfectly rounded corners and copy CSS code instantly.',
    h1: 'Generate CSS Border Radius Values',
    intro: 'Create border-radius values for all four corners of an element with live visual preview. Generate simple rounded corners or complex asymmetric shapes by controlling each corner individually. Perfect for creating modern UI elements like buttons, cards, images, and containers. Essential for frontend developers implementing design systems and component libraries with consistent border styling.',
    keywords: ['css border radius', 'border radius generator', 'rounded corners', 'css round corners', 'border-radius'],
    relatedTools: ['css-box-shadow-generator', 'css-gradient-generator', 'css-formatter'],
    tags: ['css', 'border-radius', 'developer', 'design', 'generator', 'styling']
  },
  {
    slug: 'html-table-generator',
    name: 'HTML Table Generator',
    shortDescription: 'Generate HTML tables from CSV or structured data',
    categorySlug: 'code-tools',
    seoTitle: 'HTML Table Generator - Create HTML Tables',
    seoDescription: 'Generate HTML tables from CSV data or text input. Create properly formatted HTML table markup with headers and data rows instantly.',
    h1: 'Generate HTML Tables from Data',
    intro: 'Convert CSV data or structured text into properly formatted HTML tables with semantic markup. Automatically generates table headers, rows, and cells with clean, valid HTML code. Perfect for creating data tables, pricing tables, comparison charts, and content tables for web pages. Essential for web developers who need to quickly create accessible, well-structured table markup.',
    keywords: ['html table generator', 'csv to html table', 'table generator', 'html table maker', 'create html table'],
    relatedTools: ['csv-formatter', 'html-formatter', 'markdown-to-html'],
    tags: ['html', 'table', 'developer', 'generator', 'markup', 'data']
  },
  {
    slug: 'sql-formatter',
    name: 'SQL Formatter',
    shortDescription: 'Format and beautify SQL queries with proper indentation',
    categorySlug: 'code-tools',
    seoTitle: 'SQL Formatter - Beautify SQL Queries Online',
    seoDescription: 'Format SQL queries with proper indentation, keyword capitalization, and structure. Beautify messy SQL for better readability.',
    h1: 'Format SQL Queries for Readability',
    intro: 'Format and beautify SQL queries with proper indentation, keyword capitalization, and consistent structure. Transform minified or poorly formatted SQL into readable, maintainable code. Essential for database developers, data analysts, and backend engineers working with complex queries. Supports standard SQL syntax including SELECT, INSERT, UPDATE, DELETE, joins, subqueries, and common SQL functions.',
    keywords: ['sql formatter', 'format sql', 'beautify sql', 'sql pretty print', 'sql beautifier'],
    relatedTools: ['code-beautifier', 'json-formatter', 'html-formatter'],
    tags: ['sql', 'database', 'developer', 'formatter', 'query', 'data']
  },
  {
    slug: 'robots-txt-generator',
    name: 'Robots.txt Generator',
    shortDescription: 'Create robots.txt files for search engine crawling',
    categorySlug: 'web-tools',
    seoTitle: 'Robots.txt Generator - Create Robots File for SEO',
    seoDescription: 'Generate robots.txt files to control search engine crawling. Create properly formatted robots files with user-agent rules and sitemap references.',
    h1: 'Generate Robots.txt for Search Engines',
    intro: 'Create properly formatted robots.txt files that control how search engines crawl your website. Specify which pages or directories should be crawled or blocked, set crawl delays, and reference your sitemap location. Essential for managing search engine access and protecting sensitive areas of your site.',
    keywords: ['robots.txt', 'robots file', 'crawl control', 'search engine', 'robots generator'],
    relatedTools: ['sitemap-xml-helper', 'canonical-tag-checker', 'redirect-rule-generator'],
    tags: ['seo', 'technical-seo', 'crawling', 'robots', 'web', 'indexing']
  },
  {
    slug: 'sitemap-xml-generator',
    name: 'Sitemap XML Generator',
    shortDescription: 'Create XML sitemaps for search engine indexing',
    categorySlug: 'seo-tools',
    seoTitle: 'Sitemap XML Generator - Generate XML Sitemaps',
    seoDescription: 'Generate XML sitemaps for better search engine indexing. Create properly formatted sitemap files with URLs, priorities, and change frequencies.',
    h1: 'Create XML Sitemaps for Better Indexing',
    intro: 'Generate XML sitemap files that help search engines discover and index your website content efficiently. Include URLs, last modification dates, change frequencies, and priority levels to guide search engine crawling. Proper sitemaps improve indexation and help ensure important pages get crawled regularly.',
    keywords: ['xml sitemap', 'sitemap generator', 'sitemap.xml', 'search engine indexing', 'sitemap creator'],
    relatedTools: ['robots-meta-tag-generator', 'canonical-tag-generator', 'redirect-rule-generator'],
    tags: ['seo', 'sitemap', 'indexing', 'technical-seo', 'xml', 'crawling']
  },
  {
    slug: 'canonical-tag-checker',
    name: 'Canonical Tag Checker',
    shortDescription: 'Verify canonical tags for duplicate content management',
    categorySlug: 'web-tools',
    seoTitle: 'Canonical Tag Checker - Validate Canonical URLs',
    seoDescription: 'Check canonical tags to prevent duplicate content issues. Verify canonical URL implementation and ensure proper SEO configuration.',
    h1: 'Validate Canonical Tags for SEO',
    intro: 'Check canonical tags to ensure proper implementation and prevent duplicate content penalties. Canonical tags tell search engines which version of a page is the primary version when multiple URLs contain similar content. Essential for managing URL parameters, pagination, and content syndication while maintaining SEO value.',
    keywords: ['canonical tag', 'canonical url', 'duplicate content', 'rel canonical', 'canonical checker'],
    relatedTools: ['robots-txt-generator', 'sitemap-xml-helper', 'redirect-rule-generator'],
    tags: ['seo', 'canonical', 'duplicate-content', 'technical-seo', 'web', 'audit']
  },
  {
    slug: 'redirect-rule-generator',
    name: 'Redirect Rule Generator',
    shortDescription: 'Generate redirect rules for server configuration',
    categorySlug: 'seo-tools',
    seoTitle: 'Redirect Rule Generator - Create Redirect Rules',
    seoDescription: 'Generate redirect rules for Apache, Nginx, and other servers. Create 301 redirects to preserve SEO value when moving or removing pages.',
    h1: 'Create Server Redirect Rules',
    intro: 'Generate properly formatted redirect rules for web servers including Apache, Nginx, and IIS. Create 301 permanent redirects to preserve SEO value when moving, removing, or consolidating pages. Essential for site migrations, URL restructuring, and maintaining search rankings when changing site architecture.',
    keywords: ['redirect rules', '301 redirect', 'redirect generator', 'htaccess redirect', 'nginx redirect'],
    relatedTools: ['canonical-tag-generator', 'robots-meta-tag-generator', 'sitemap-xml-generator'],
    tags: ['seo', 'redirects', 'technical-seo', 'server', 'web', 'http']
  },
  {
    slug: 'meta-tag-extractor',
    name: 'HTML Meta Tag Extractor',
    shortDescription: 'Extract meta tags from HTML pages',
    categorySlug: 'web-tools',
    seoTitle: 'HTML Meta Tag Extractor - Extract SEO Meta Tags',
    seoDescription: 'Extract all meta tags from HTML including title, description, canonical, Open Graph, and Twitter tags. Analyze page SEO quickly.',
    h1: 'Extract Meta Tags from HTML',
    intro: 'Extract and analyze all meta tags from HTML pages including title tags, meta descriptions, canonical URLs, robots directives, Open Graph tags, and Twitter Card tags. Perfect for SEO audits, competitive analysis, and verifying proper meta tag implementation. Simply paste your HTML and instantly see all extracted meta information.',
    keywords: ['meta tag extractor', 'html parser', 'seo analyzer', 'meta tags', 'extract meta'],
    relatedTools: ['canonical-tag-checker', 'robots-txt-generator', 'http-header-checker'],
    tags: ['seo', 'metadata', 'html', 'parser', 'audit', 'web']
  },
  {
    slug: 'html-link-extractor',
    name: 'HTML Link Extractor',
    shortDescription: 'Extract all links from HTML pages',
    categorySlug: 'web-tools',
    seoTitle: 'HTML Link Extractor - Extract Links from HTML',
    seoDescription: 'Extract all internal and external links from HTML. Analyze anchor tags, URLs, and anchor text for SEO and link analysis.',
    h1: 'Extract All Links from HTML',
    intro: 'Extract and analyze all links from HTML pages. Separate internal links from external links, view anchor text, and analyze link structure. Perfect for SEO audits, link building analysis, and understanding site architecture. Simply paste your HTML and instantly see all extracted links with their properties.',
    keywords: ['link extractor', 'html parser', 'link analyzer', 'extract links', 'anchor tags'],
    relatedTools: ['canonical-tag-checker', 'meta-tag-extractor', 'http-header-checker'],
    tags: ['html', 'links', 'parser', 'seo', 'audit', 'web']
  },
  {
    slug: 'http-header-checker',
    name: 'HTTP Header Checker',
    shortDescription: 'Analyze and validate HTTP response headers',
    categorySlug: 'web-tools',
    seoTitle: 'HTTP Header Checker - Analyze HTTP Headers Online',
    seoDescription: 'Check and analyze HTTP response headers. Validate cache control, security headers, and content type headers for web optimization.',
    h1: 'Analyze HTTP Response Headers',
    intro: 'Analyze HTTP response headers to check cache control directives, security headers, content types, and other server responses. Essential for debugging web applications and optimizing website performance.',
    keywords: ['http headers', 'header checker', 'response headers', 'http header analyzer', 'check headers'],
    relatedTools: ['cache-control-header-generator', 'url-redirect-checker', 'website-status-checker'],
    tags: ['http', 'headers', 'developer', 'web', 'performance', 'server']
  },
  {
    slug: 'url-redirect-checker',
    name: 'URL Redirect Checker',
    shortDescription: 'Check URL redirects and redirect chains',
    categorySlug: 'web-tools',
    seoTitle: 'URL Redirect Checker - Check 301 and 302 Redirects',
    seoDescription: 'Check URL redirects and detect redirect chains. Verify 301, 302, and other HTTP redirects for SEO and performance.',
    h1: 'Check URL Redirects and Redirect Chains',
    intro: 'Check URL redirects to verify redirect status codes including 301 permanent redirects and 302 temporary redirects. Detect redirect chains that can slow down page loading and impact SEO.',
    keywords: ['redirect checker', 'check redirects', 'url redirect', '301 checker', 'redirect chain'],
    relatedTools: ['redirect-rule-generator', 'canonical-tag-checker', 'http-header-checker'],
    tags: ['url', 'redirects', 'seo', 'http', 'web', 'technical-seo']
  },
  {
    slug: 'ssl-certificate-checker',
    name: 'SSL Certificate Checker',
    shortDescription: 'Check SSL certificate status and validity',
    categorySlug: 'web-tools',
    seoTitle: 'SSL Certificate Checker - Verify SSL Certificates',
    seoDescription: 'Check SSL certificate status, expiration dates, and validity. Verify HTTPS configuration and certificate information.',
    h1: 'Verify SSL Certificate Status',
    intro: 'Check SSL certificate information including validity, expiration dates, issuer details, and certificate chain. Essential for maintaining secure HTTPS connections and avoiding certificate warnings.',
    keywords: ['ssl checker', 'ssl certificate', 'certificate checker', 'https checker', 'ssl validator'],
    relatedTools: ['website-status-checker', 'domain-age-checker', 'http-header-checker'],
    tags: ['ssl', 'security', 'https', 'web', 'certificate', 'server']
  },
  {
    slug: 'website-status-checker',
    name: 'Website Status Checker',
    shortDescription: 'Check website uptime and HTTP status codes',
    categorySlug: 'web-tools',
    seoTitle: 'Website Status Checker - Check Site Uptime and Status',
    seoDescription: 'Check website status codes and uptime. Verify if websites are online and responding with proper HTTP codes.',
    h1: 'Check Website Status and Uptime',
    intro: 'Check website availability and HTTP status codes including 200 OK, 404 Not Found, 500 Server Error, and other response codes. Monitor website uptime and verify server responses.',
    keywords: ['website status', 'uptime checker', 'site status', 'http status', 'website monitor'],
    relatedTools: ['ssl-certificate-checker', 'http-header-checker', 'url-redirect-checker'],
    tags: ['website', 'uptime', 'http', 'web', 'status', 'monitoring']
  },
  {
    slug: 'domain-age-checker',
    name: 'Domain Age Checker',
    shortDescription: 'Check domain age and registration information',
    categorySlug: 'web-tools',
    seoTitle: 'Domain Age Checker - Check Domain Registration Date',
    seoDescription: 'Check domain age and registration information. Find out when domains were registered and view WHOIS data.',
    h1: 'Check Domain Age and Registration',
    intro: 'Check domain age to find registration dates, expiration dates, and domain history. Domain age can be an important factor for SEO and website credibility assessment.',
    keywords: ['domain age', 'domain checker', 'whois lookup', 'domain registration', 'domain history'],
    relatedTools: ['ssl-certificate-checker', 'website-status-checker', 'robots-txt-generator'],
    tags: ['domain', 'seo', 'web', 'whois', 'research', 'audit']
  },
  {
    slug: 'user-agent-parser',
    name: 'User Agent Parser',
    shortDescription: 'Parse and analyze User-Agent strings',
    categorySlug: 'web-tools',
    seoTitle: 'User Agent Parser - Parse User Agent Strings Online',
    seoDescription: 'Parse User-Agent strings to identify browsers, operating systems, and devices. Analyze user agent information for web analytics.',
    h1: 'Parse User-Agent Strings',
    intro: 'Parse User-Agent strings to extract browser information, operating system details, device types, and browser versions. Essential for web analytics, server logs analysis, and understanding visitor environments.',
    keywords: ['user agent', 'user agent parser', 'parse user agent', 'browser detection', 'ua parser'],
    relatedTools: ['http-header-checker', 'website-status-checker', 'domain-age-checker'],
    tags: ['user-agent', 'browser', 'developer', 'http', 'parsing', 'analytics']
  },
  {
    slug: 'hreflang-tag-generator',
    name: 'Hreflang Tag Generator',
    shortDescription: 'Generate hreflang tags for multilingual websites',
    categorySlug: 'web-tools',
    seoTitle: 'Hreflang Tag Generator - Create International SEO Tags',
    seoDescription: 'Generate hreflang tags for multilingual and multi-regional websites. Create proper hreflang link tags for international SEO.',
    h1: 'Generate Hreflang Tags for Multilingual Sites',
    intro: 'Generate hreflang link tags for multilingual and multi-regional websites. Hreflang tags tell search engines about language and regional variations of pages, improving international SEO.',
    keywords: ['hreflang', 'hreflang generator', 'multilingual seo', 'international seo', 'language tags'],
    relatedTools: ['canonical-tag-checker', 'sitemap-xml-generator', 'robots-txt-generator'],
    tags: ['seo', 'international-seo', 'hreflang', 'multilingual', 'html', 'technical-seo']
  },
  {
    slug: 'cache-control-header-generator',
    name: 'Cache Control Header Generator',
    shortDescription: 'Generate Cache-Control HTTP headers for caching',
    categorySlug: 'web-tools',
    seoTitle: 'Cache Control Header Generator - Create Cache Headers',
    seoDescription: 'Generate Cache-Control HTTP headers for browser and CDN caching strategies. Create cache directives for static and dynamic content.',
    h1: 'Generate Cache-Control Headers',
    intro: 'Generate Cache-Control HTTP headers to control browser and CDN caching behavior. Configure caching strategies for static assets, dynamic pages, and API responses to optimize website performance.',
    keywords: ['cache control', 'cache headers', 'http caching', 'cache directives', 'browser cache'],
    relatedTools: ['http-header-checker', 'website-status-checker', 'redirect-rule-generator'],
    tags: ['http', 'caching', 'developer', 'performance', 'headers', 'server']
  },
  {
    slug: 'text-case-converter',
    name: 'Text Case Converter',
    shortDescription: 'Convert text to uppercase, lowercase, title case, and more',
    categorySlug: 'text-tools',
    seoTitle: 'Text Case Converter - Change Text Case Online',
    seoDescription: 'Convert text case online. Change text to uppercase, lowercase, title case, sentence case, and other formats instantly.',
    h1: 'Convert Text Between Different Cases',
    intro: 'Transform text between different case formats including uppercase, lowercase, title case, sentence case, and alternating case. Useful for fixing text formatting, preparing content for different contexts, or correcting text that was typed with caps lock enabled. Works with any length of text and processes instantly in your browser.',
    keywords: ['text case', 'uppercase converter', 'lowercase converter', 'title case', 'case converter'],
    relatedTools: ['word-counter', 'unicode-bold-text-generator'],
    tags: ['text', 'case', 'formatting', 'writer', 'converter', 'text-cleanup']
  },
  {
    slug: 'word-counter',
    name: 'Word Counter',
    shortDescription: 'Count words, characters, sentences, and paragraphs',
    categorySlug: 'text-tools',
    seoTitle: 'Word Counter - Count Words and Characters Online',
    seoDescription: 'Count words, characters, sentences, and paragraphs in text. Track reading time and character limits for writing and editing.',
    h1: 'Count Words, Characters, and Paragraphs',
    intro: 'Count words, characters, sentences, and paragraphs in text to track writing progress, meet length requirements, or stay within character limits. Displays total counts, counts with and without spaces, and estimates reading time. Essential for writers, students, and content creators who need to meet specific length requirements.',
    keywords: ['word counter', 'character counter', 'word count', 'text counter', 'character count'],
    relatedTools: ['text-case-converter', 'remove-line-breaks', 'duplicate-line-remover'],
    tags: ['text', 'writing', 'word-count', 'counter', 'writer', 'character-count']
  },
  {
    slug: 'remove-line-breaks',
    name: 'Remove Line Breaks',
    shortDescription: 'Remove unwanted line breaks and join text',
    categorySlug: 'text-tools',
    seoTitle: 'Remove Line Breaks - Join Text Lines Online',
    seoDescription: 'Remove line breaks from text and join lines into continuous text. Fix formatting from PDF copies and clean up text wrapping.',
    h1: 'Strip Line Breaks from Text',
    intro: 'Remove line breaks from text to join separate lines into continuous paragraphs. Essential for cleaning content copied from PDFs that insert line breaks at page widths, fixing email text that wraps incorrectly, or preparing text for use in contexts where line breaks cause formatting problems.',
    keywords: ['remove line breaks', 'join lines', 'remove newlines', 'text cleanup', 'line break remover'],
    relatedTools: ['duplicate-line-remover', 'word-counter'],
    tags: ['text', 'formatting', 'text-cleanup', 'line-breaks', 'writer', 'cleanup']
  },
  {
    slug: 'duplicate-line-remover',
    name: 'Duplicate Line Remover',
    shortDescription: 'Remove duplicate lines from text',
    categorySlug: 'text-tools',
    seoTitle: 'Duplicate Line Remover - Remove Duplicate Text Lines',
    seoDescription: 'Remove duplicate lines from text and keep only unique lines. Clean up lists, data files, and repeated content instantly.',
    h1: 'Remove Duplicate Lines from Text',
    intro: 'Remove duplicate lines from text while keeping unique lines. Useful for cleaning data lists, removing repeated entries, deduplicating combined files, or preparing unique content from sources with redundancy. Choose whether to keep the first or last occurrence of duplicates and whether to ignore case when comparing lines.',
    keywords: ['remove duplicates', 'duplicate line remover', 'unique lines', 'deduplicate text', 'remove repeated lines'],
    relatedTools: ['remove-line-breaks', 'word-counter'],
    tags: ['text', 'deduplication', 'text-cleanup', 'lines', 'data-cleanup', 'list']
  },
  {
    slug: 'clean-ai-text',
    name: 'Clean AI Text',
    shortDescription: 'Remove AI formatting artifacts and normalize text',
    categorySlug: 'ai-text-tools',
    seoTitle: 'Clean AI Text - Remove AI Formatting Artifacts',
    seoDescription: 'Clean AI-generated text by removing markdown formatting, normalizing spacing, and fixing AI output artifacts for clean plain text.',
    h1: 'Clean AI-Generated Text Output',
    intro: 'Remove formatting artifacts from AI-generated text including markdown syntax, extra spacing, strange characters, and irregular line breaks. Perfect for cleaning ChatGPT, Claude, or other AI tool outputs before using the text in documents, emails, or social media posts.',
    keywords: ['clean ai text', 'ai text cleaner', 'remove ai formatting', 'chatgpt text cleaner', 'ai output cleaner'],
    relatedTools: ['remove-ai-formatting', 'chatgpt-to-plain-text', 'fix-ai-spacing'],
    tags: ['ai', 'text-cleanup', 'chatgpt', 'formatting', 'markdown', 'plain-text']
  },
  {
    slug: 'remove-ai-formatting',
    name: 'Remove AI Formatting',
    shortDescription: 'Strip AI markdown and formatting artifacts',
    categorySlug: 'ai-text-tools',
    seoTitle: 'Remove AI Formatting - Strip AI Markdown Online',
    seoDescription: 'Remove AI formatting including markdown, code blocks, and syntax from ChatGPT, Claude, and other AI tool outputs.',
    h1: 'Strip Formatting from AI Output',
    intro: 'Remove markdown formatting and artifacts from AI-generated content. Strip bold, italic, code blocks, headers, and other formatting that AI tools add to their responses. Get clean plain text ready to use anywhere.',
    keywords: ['remove ai formatting', 'strip ai markdown', 'ai formatter', 'clean ai output', 'ai text stripper'],
    relatedTools: ['clean-ai-text', 'chatgpt-to-plain-text', 'remove-markdown-formatting'],
    tags: ['ai', 'formatting', 'markdown', 'text-cleanup', 'chatgpt', 'plain-text']
  },
  {
    slug: 'chatgpt-to-plain-text',
    name: 'ChatGPT to Plain Text',
    shortDescription: 'Convert ChatGPT output to clean plain text',
    categorySlug: 'ai-text-tools',
    seoTitle: 'ChatGPT to Plain Text - Clean ChatGPT Formatting',
    seoDescription: 'Convert ChatGPT formatted responses to plain text. Remove markdown, code formatting, and ChatGPT styling artifacts.',
    h1: 'Convert ChatGPT Output to Plain Text',
    intro: 'Clean ChatGPT responses by removing all markdown formatting, code blocks, bold/italic styling, and other formatting artifacts. Convert formatted AI responses into clean plain text suitable for emails, documents, or platforms that do not support markdown.',
    keywords: ['chatgpt to text', 'chatgpt plain text', 'clean chatgpt', 'chatgpt formatter', 'chatgpt converter'],
    relatedTools: ['clean-ai-text', 'remove-ai-formatting', 'fix-ai-spacing'],
    tags: ['ai', 'chatgpt', 'plain-text', 'markdown', 'text-cleanup', 'formatting']
  },
  {
    slug: 'fix-ai-spacing',
    name: 'Fix AI Spacing',
    shortDescription: 'Fix spacing issues in AI-generated text',
    categorySlug: 'ai-text-tools',
    seoTitle: 'Fix AI Spacing - Normalize AI Text Spacing',
    seoDescription: 'Fix spacing problems in AI-generated text. Remove extra spaces, normalize line breaks, and clean whitespace in AI output.',
    h1: 'Normalize Spacing in AI Text',
    intro: 'Fix spacing issues commonly found in AI-generated text including extra spaces, irregular line breaks, and inconsistent paragraph spacing. Normalize whitespace to create properly formatted text from ChatGPT, Claude, or other AI tool outputs.',
    keywords: ['fix ai spacing', 'ai spacing fixer', 'normalize ai text', 'ai whitespace', 'clean ai spacing'],
    relatedTools: ['clean-ai-text', 'remove-ai-formatting'],
    tags: ['ai', 'spacing', 'text-cleanup', 'formatting', 'whitespace', 'chatgpt']
  },
  {
    slug: 'ai-paragraph-cleaner',
    name: 'AI Paragraph Cleaner',
    shortDescription: 'Clean and normalize paragraph structure in AI text',
    categorySlug: 'ai-text-tools',
    seoTitle: 'AI Paragraph Cleaner - Fix AI Paragraph Formatting',
    seoDescription: 'Clean AI-generated paragraph formatting. Fix paragraph breaks, remove extra spacing, and normalize paragraph structure in AI text output.',
    h1: 'Clean and Normalize AI Paragraph Structure',
    intro: 'Clean and normalize paragraph structure in AI-generated text by fixing paragraph breaks, removing inconsistent spacing between paragraphs, and ensuring proper paragraph formatting. Perfect for preparing AI content from ChatGPT, Claude, or other AI tools for professional documents, blog posts, or publishing.',
    keywords: ['ai paragraph cleaner', 'clean ai paragraphs', 'fix ai paragraph formatting', 'normalize ai paragraphs', 'ai paragraph fixer'],
    relatedTools: ['clean-ai-text', 'fix-ai-spacing', 'ai-essay-formatter'],
    tags: ['ai', 'paragraphs', 'text-cleanup', 'formatting', 'chatgpt', 'cleanup']
  },
  {
    slug: 'ai-bullet-point-fixer',
    name: 'AI Bullet Point Fixer',
    shortDescription: 'Fix bullet point formatting in AI-generated lists',
    categorySlug: 'ai-text-tools',
    seoTitle: 'AI Bullet Point Fixer - Clean AI List Formatting',
    seoDescription: 'Fix bullet point and list formatting in AI-generated text. Remove markdown symbols, normalize spacing, and clean AI list output.',
    h1: 'Fix Bullet Points in AI-Generated Text',
    intro: 'Fix bullet point and list formatting in AI-generated content by removing markdown asterisks, dashes, and symbols, normalizing spacing, and creating clean list formatting. Essential for cleaning AI lists from ChatGPT, Claude, or other AI assistants before using in documents or presentations.',
    keywords: ['ai bullet point fixer', 'fix ai lists', 'clean ai bullet points', 'ai list formatter', 'normalize ai lists'],
    relatedTools: ['remove-ai-formatting', 'ai-markdown-remover', 'clean-ai-text'],
    tags: ['ai', 'bullet-points', 'formatting', 'list', 'text-cleanup', 'chatgpt']
  },
  {
    slug: 'ai-essay-formatter',
    name: 'AI Essay Formatter',
    shortDescription: 'Format AI-generated essays and articles properly',
    categorySlug: 'ai-text-tools',
    seoTitle: 'AI Essay Formatter - Format AI-Generated Articles',
    seoDescription: 'Format AI-generated essays, articles, and long-form content. Fix paragraph structure, remove markdown, and prepare AI text for academic or professional use.',
    h1: 'Format AI-Generated Essays and Articles',
    intro: 'Format AI-generated essays, articles, and long-form content for academic or professional use. Remove formatting artifacts, normalize paragraph structure, fix spacing, and ensure proper essay formatting. Ideal for preparing AI-written content from ChatGPT, Claude, or other AI writing assistants for submission or publication.',
    keywords: ['ai essay formatter', 'format ai essay', 'ai article formatter', 'clean ai writing', 'ai academic formatter'],
    relatedTools: ['ai-paragraph-cleaner', 'clean-ai-text', 'remove-ai-formatting'],
    tags: ['ai', 'essay', 'formatting', 'academic', 'writer', 'chatgpt']
  },
  {
    slug: 'ai-markdown-remover',
    name: 'AI Markdown Remover',
    shortDescription: 'Remove markdown syntax from AI responses',
    categorySlug: 'ai-text-tools',
    seoTitle: 'AI Markdown Remover - Strip AI Markdown Formatting',
    seoDescription: 'Remove markdown syntax from AI-generated text. Strip bold, italic, headers, code blocks, and all markdown formatting from AI responses.',
    h1: 'Remove Markdown from AI-Generated Text',
    intro: 'Remove all markdown syntax and formatting from AI-generated responses including bold, italic, headers, code blocks, links, and other markdown elements. Get clean plain text from ChatGPT, Claude, or other AI systems that add markdown formatting to their responses.',
    keywords: ['ai markdown remover', 'remove ai markdown', 'strip ai markdown', 'clean ai markdown', 'ai markdown stripper'],
    relatedTools: ['remove-ai-formatting', 'remove-markdown-formatting', 'chatgpt-to-plain-text'],
    tags: ['ai', 'markdown', 'text-cleanup', 'formatting', 'chatgpt', 'plain-text']
  },
  {
    slug: 'ai-text-humanizer',
    name: 'AI Text Humanizer',
    shortDescription: 'Make AI-generated text sound more natural and human',
    categorySlug: 'ai-text-tools',
    seoTitle: 'AI Text Humanizer - Make AI Text Sound Natural',
    seoDescription: 'Humanize AI-generated text by removing robotic patterns, fixing awkward phrasing, and making AI content sound more natural and conversational.',
    h1: 'Humanize AI-Generated Text',
    intro: 'Make AI-generated text sound more natural and human by removing robotic patterns, fixing awkward phrasing, and improving the conversational flow. Transform formal AI output into natural-sounding content suitable for casual communication, social media, or personal correspondence.',
    keywords: ['ai text humanizer', 'humanize ai text', 'make ai sound human', 'natural ai text', 'ai text naturalizer'],
    relatedTools: ['clean-ai-text', 'ai-text-simplifier', 'chatgpt-to-plain-text'],
    tags: ['ai', 'humanizing', 'writing', 'chatgpt', 'content', 'natural-language']
  },
  {
    slug: 'ai-line-break-fixer',
    name: 'AI Line Break Fixer',
    shortDescription: 'Fix line break issues in AI-generated text',
    categorySlug: 'ai-text-tools',
    seoTitle: 'AI Line Break Fixer - Fix AI Text Line Breaks',
    seoDescription: 'Fix line break problems in AI-generated text. Remove unwanted line breaks, normalize paragraph spacing, and fix AI formatting issues.',
    h1: 'Fix Line Breaks in AI-Generated Text',
    intro: 'Fix line break issues in AI-generated content by removing unnecessary line breaks, normalizing paragraph spacing, and fixing formatting problems. Clean up AI text from ChatGPT, Claude, or other AI systems that insert awkward line breaks or spacing.',
    keywords: ['ai line break fixer', 'fix ai line breaks', 'remove ai line breaks', 'ai spacing fixer', 'normalize ai breaks'],
    relatedTools: ['fix-ai-spacing', 'remove-line-breaks', 'ai-paragraph-cleaner'],
    tags: ['ai', 'line-breaks', 'text-cleanup', 'formatting', 'chatgpt', 'whitespace']
  },
  {
    slug: 'ai-copy-cleaner',
    name: 'AI Copy Cleaner',
    shortDescription: 'Clean AI text for copywriting and marketing',
    categorySlug: 'ai-text-tools',
    seoTitle: 'AI Copy Cleaner - Clean AI Text for Marketing',
    seoDescription: 'Clean AI-generated copy for marketing and advertising. Remove formatting, fix tone, and prepare AI text for professional copywriting use.',
    h1: 'Clean AI Text for Copywriting',
    intro: 'Clean AI-generated copy for marketing, advertising, and professional communications. Remove formatting artifacts, normalize spacing, and prepare AI-written content for use in marketing materials, ad copy, email campaigns, or professional correspondence.',
    keywords: ['ai copy cleaner', 'clean ai copy', 'ai copywriting cleaner', 'marketing copy cleaner', 'ai ad copy cleaner'],
    relatedTools: ['clean-ai-text', 'ai-text-humanizer', 'chatgpt-to-plain-text'],
    tags: ['ai', 'copywriting', 'text-cleanup', 'marketing', 'chatgpt', 'formatting']
  },
  {
    slug: 'ai-text-simplifier',
    name: 'AI Text Simplifier',
    shortDescription: 'Simplify complex AI-generated text',
    categorySlug: 'ai-text-tools',
    seoTitle: 'AI Text Simplifier - Simplify Complex AI Text',
    seoDescription: 'Simplify complex AI-generated text. Make AI content easier to read by reducing complexity, shortening sentences, and improving clarity.',
    h1: 'Simplify AI-Generated Text',
    intro: 'Simplify complex AI-generated text by reducing complexity, shortening long sentences, removing jargon, and improving overall readability. Perfect for making technical AI output accessible to general audiences or simplifying overly verbose AI responses.',
    keywords: ['ai text simplifier', 'simplify ai text', 'make ai text simple', 'ai readability', 'simplify ai writing'],
    relatedTools: ['ai-text-humanizer', 'clean-ai-text', 'ai-paragraph-cleaner'],
    tags: ['ai', 'readability', 'writing', 'simplification', 'chatgpt', 'content']
  },
  {
    slug: 'serp-preview-tool',
    name: 'SERP Preview Tool',
    shortDescription: 'Preview how pages appear in Google search results',
    categorySlug: 'seo-tools',
    seoTitle: 'SERP Preview Tool - Google Search Result Preview',
    seoDescription: 'Preview how your page will appear in Google search results. Test title tags, meta descriptions, and URLs in SERP preview.',
    h1: 'Preview Google Search Results',
    intro: 'Preview how your web page will appear in Google search results by simulating the SERP display. Test title tags, meta descriptions, and URLs to ensure they display correctly and attract clicks. See character truncation and optimize for maximum impact in search results.',
    keywords: ['serp preview', 'google preview', 'search preview', 'serp simulator', 'google result preview'],
    relatedTools: ['title-tag-length-checker', 'meta-description-length-checker', 'meta-tag-generator'],
    tags: ['seo', 'serp', 'preview', 'title-tag', 'on-page-seo', 'search']
  },
  {
    slug: 'open-graph-tag-generator',
    name: 'Open Graph Tag Generator',
    shortDescription: 'Generate Open Graph meta tags for social media',
    categorySlug: 'seo-tools',
    seoTitle: 'Open Graph Tag Generator - Create OG Tags',
    seoDescription: 'Generate Open Graph meta tags for Facebook, Twitter, and LinkedIn. Create og:title, og:description, og:image tags for social sharing.',
    h1: 'Generate Open Graph Meta Tags',
    intro: 'Generate Open Graph meta tags for social media platforms including Facebook, Twitter, and LinkedIn. Create og:title, og:description, og:image, and other OG tags to control how your content appears when shared on social networks.',
    keywords: ['open graph generator', 'og tags', 'facebook meta tags', 'social meta tags', 'twitter card generator'],
    relatedTools: ['twitter-card-generator', 'meta-tag-generator', 'open-graph-tag-preview'],
    tags: ['seo', 'social-media', 'open-graph', 'metadata', 'marketing', 'sharing']
  },
  {
    slug: 'twitter-card-generator',
    name: 'Twitter Card Generator',
    shortDescription: 'Generate Twitter Card meta tags',
    categorySlug: 'seo-tools',
    seoTitle: 'Twitter Card Generator - Create Twitter Meta Tags',
    seoDescription: 'Generate Twitter Card meta tags for rich tweets. Create twitter:card, twitter:title, twitter:description tags for better Twitter sharing.',
    h1: 'Generate Twitter Card Meta Tags',
    intro: 'Generate Twitter Card meta tags to enhance how your content appears when shared on Twitter. Create twitter:card, twitter:title, twitter:description, twitter:image tags for rich media tweets that attract more engagement.',
    keywords: ['twitter card generator', 'twitter meta tags', 'twitter card', 'twitter tags', 'twitter seo'],
    relatedTools: ['open-graph-tag-generator', 'meta-tag-generator', 'open-graph-tag-preview'],
    tags: ['seo', 'social-media', 'twitter', 'metadata', 'marketing', 'sharing']
  },
  {
    slug: 'html-sitemap-generator',
    name: 'HTML Sitemap Generator',
    shortDescription: 'Create HTML sitemaps for user navigation',
    categorySlug: 'seo-tools',
    seoTitle: 'HTML Sitemap Generator - Create HTML Site Maps',
    seoDescription: 'Generate HTML sitemaps for website navigation. Create user-friendly sitemap pages that help visitors and search engines discover content.',
    h1: 'Generate HTML Sitemaps',
    intro: 'Generate HTML sitemap pages that help users navigate your website and assist search engines in discovering content. Unlike XML sitemaps, HTML sitemaps are designed for human visitors and improve site usability.',
    keywords: ['html sitemap', 'sitemap generator', 'site map', 'navigation sitemap', 'user sitemap'],
    relatedTools: ['sitemap-xml-generator', 'meta-tag-generator', 'robots-meta-tag-generator'],
    tags: ['seo', 'sitemap', 'navigation', 'indexing', 'web', 'html']
  },
  {
    slug: 'keyword-density-checker',
    name: 'Keyword Density Checker',
    shortDescription: 'Check keyword density for SEO optimization',
    categorySlug: 'seo-tools',
    seoTitle: 'Keyword Density Checker - Analyze Keyword Usage',
    seoDescription: 'Check keyword density in content for SEO. Analyze keyword frequency and optimize content for target keywords.',
    h1: 'Check Keyword Density',
    intro: 'Check keyword density to ensure optimal keyword usage in your content. Analyze how frequently keywords appear and maintain natural keyword distribution to avoid over-optimization while ensuring proper SEO targeting.',
    keywords: ['keyword density', 'keyword checker', 'seo keywords', 'keyword frequency', 'keyword analysis'],
    relatedTools: ['meta-description-generator', 'title-tag-generator', 'serp-preview-tool'],
    tags: ['seo', 'keywords', 'content', 'on-page-seo', 'analysis', 'writing']
  },
  {
    slug: 'schema-markup-generator',
    name: 'Schema Markup Generator',
    shortDescription: 'Generate JSON-LD schema markup for rich results',
    categorySlug: 'seo-tools',
    seoTitle: 'Schema Markup Generator - Create JSON-LD Schema',
    seoDescription: 'Generate schema markup for rich search results. Create JSON-LD structured data for articles, products, recipes, and more.',
    h1: 'Generate Schema Markup',
    intro: 'Generate schema markup (structured data) using JSON-LD format to help search engines understand your content and display rich results. Create schema for articles, products, recipes, events, FAQs, and other content types.',
    keywords: ['schema markup', 'structured data', 'json-ld', 'rich snippets', 'schema generator'],
    relatedTools: ['faq-schema-generator', 'article-schema-generator', 'breadcrumb-schema-generator'],
    tags: ['seo', 'schema', 'structured-data', 'json-ld', 'rich-results', 'technical-seo']
  },
  {
    slug: 'faq-schema-generator',
    name: 'FAQ Schema Generator',
    shortDescription: 'Generate FAQ schema markup for rich results',
    categorySlug: 'seo-tools',
    seoTitle: 'FAQ Schema Generator - Create FAQ Structured Data',
    seoDescription: 'Generate FAQ schema markup for rich search results. Create JSON-LD FAQ structured data to display Q&A in search results.',
    h1: 'Generate FAQ Schema Markup',
    intro: 'Generate FAQ schema markup to display your questions and answers directly in search results. Create properly formatted JSON-LD FAQ structured data that helps your FAQs appear in rich results.',
    keywords: ['faq schema', 'faq structured data', 'faq json-ld', 'faq rich results', 'question schema'],
    relatedTools: ['schema-markup-generator', 'article-schema-generator', 'meta-tag-generator'],
    tags: ['seo', 'schema', 'structured-data', 'faq', 'json-ld', 'rich-results']
  },
  {
    slug: 'article-schema-generator',
    name: 'Article Schema Generator',
    shortDescription: 'Generate Article schema markup for blog posts',
    categorySlug: 'seo-tools',
    seoTitle: 'Article Schema Generator - Create Article Structured Data',
    seoDescription: 'Generate Article schema markup for blog posts and news. Create JSON-LD article structured data for better search visibility.',
    h1: 'Generate Article Schema Markup',
    intro: 'Generate Article schema markup for blog posts, news articles, and editorial content. Create properly formatted JSON-LD Article structured data to improve search visibility and enable rich results.',
    keywords: ['article schema', 'article structured data', 'blog schema', 'news schema', 'article json-ld'],
    relatedTools: ['schema-markup-generator', 'faq-schema-generator', 'breadcrumb-schema-generator'],
    tags: ['seo', 'schema', 'structured-data', 'articles', 'json-ld', 'rich-results']
  },
  {
    slug: 'breadcrumb-schema-generator',
    name: 'Breadcrumb Schema Generator',
    shortDescription: 'Generate breadcrumb schema markup',
    categorySlug: 'seo-tools',
    seoTitle: 'Breadcrumb Schema Generator - Create Breadcrumb Structured Data',
    seoDescription: 'Generate breadcrumb schema markup for search results. Create JSON-LD breadcrumb structured data to show site hierarchy.',
    h1: 'Generate Breadcrumb Schema Markup',
    intro: 'Generate breadcrumb schema markup to display your site hierarchy in search results. Create properly formatted JSON-LD BreadcrumbList structured data that helps users understand page context.',
    keywords: ['breadcrumb schema', 'breadcrumb structured data', 'breadcrumb json-ld', 'navigation schema', 'breadcrumb seo'],
    relatedTools: ['schema-markup-generator', 'article-schema-generator', 'meta-tag-generator'],
    tags: ['seo', 'schema', 'structured-data', 'breadcrumb', 'json-ld', 'navigation']
  },
  {
    slug: 'heading-structure-analyzer',
    name: 'Heading Structure Analyzer',
    shortDescription: 'Analyze HTML heading hierarchy for SEO',
    categorySlug: 'seo-tools',
    seoTitle: 'Heading Structure Analyzer - Check H1-H6 Hierarchy',
    seoDescription: 'Analyze HTML heading structure and hierarchy. Check H1-H6 tags for proper SEO organization and accessibility.',
    h1: 'Analyze Heading Structure',
    intro: 'Analyze HTML heading structure to ensure proper hierarchy and SEO optimization. Check H1-H6 tags for correct nesting, identify multiple H1 issues, and verify logical content organization for better search engine understanding.',
    keywords: ['heading analyzer', 'h1 checker', 'heading hierarchy', 'heading structure', 'seo headings'],
    relatedTools: ['meta-tag-generator', 'html-title-extractor', 'serp-preview-tool'],
    tags: ['seo', 'html', 'headings', 'on-page-seo', 'audit', 'accessibility']
  },
  {
    slug: 'html-title-extractor',
    name: 'HTML Title Extractor',
    shortDescription: 'Extract title tags from HTML pages',
    categorySlug: 'seo-tools',
    seoTitle: 'HTML Title Extractor - Extract Title Tags from HTML',
    seoDescription: 'Extract title tags from HTML pages. Analyze page titles, check title tag length, and audit SEO title implementation.',
    h1: 'Extract HTML Title Tags',
    intro: 'Extract and analyze title tags from HTML pages. Parse HTML to find title elements, check title tag length for SEO compliance, and audit title implementation across pages. Essential for SEO audits and competitive analysis.',
    keywords: ['title extractor', 'html title', 'extract title tag', 'title parser', 'seo title checker'],
    relatedTools: ['heading-structure-analyzer', 'meta-tag-generator', 'title-tag-length-checker'],
    tags: ['seo', 'html', 'title-tag', 'parser', 'audit', 'on-page-seo']
  },
  {
    slug: 'slug-generator',
    name: 'URL Slug Generator',
    shortDescription: 'Generate SEO-friendly URL slugs from text',
    categorySlug: 'seo-tools',
    seoTitle: 'URL Slug Generator - Create SEO-Friendly Slugs',
    seoDescription: 'Generate SEO-friendly URL slugs from titles and headings. Create clean, readable URLs with automatic punctuation removal.',
    h1: 'Create SEO-Friendly URL Slugs',
    intro: 'Generate clean, SEO-friendly URL slugs from page titles and headings. Automatically converts text to lowercase, replaces spaces with hyphens, removes punctuation, and optionally removes stop words. Create readable URLs that improve SEO and user experience.',
    keywords: ['url slug', 'slug generator', 'url generator', 'seo url', 'permalink generator'],
    relatedTools: ['meta-tag-generator', 'title-tag-length-checker', 'serp-preview-tool'],
    tags: ['seo', 'url', 'slug', 'on-page-seo', 'generator', 'web']
  },
  {
    slug: 'meta-description-generator',
    name: 'Meta Description Generator',
    shortDescription: 'Generate optimized meta description tags',
    categorySlug: 'seo-tools',
    seoTitle: 'Meta Description Generator - Create SEO Meta Descriptions',
    seoDescription: 'Generate SEO-optimized meta description tags. Create meta descriptions with proper length and formatting for search engines.',
    h1: 'Generate SEO Meta Descriptions',
    intro: 'Generate properly formatted meta description tags for web pages. Automatically truncates long descriptions to fit search engine display limits and provides HTML meta tag output. Optimize meta descriptions for better click-through rates from search results.',
    keywords: ['meta description generator', 'meta description', 'seo description', 'description generator', 'meta tag'],
    relatedTools: ['meta-tag-generator', 'title-tag-generator', 'serp-preview-tool'],
    tags: ['seo', 'metadata', 'meta-tags', 'on-page-seo', 'generator', 'writing']
  },
  {
    slug: 'title-tag-generator',
    name: 'Title Tag Generator',
    shortDescription: 'Generate optimized HTML title tags',
    categorySlug: 'seo-tools',
    seoTitle: 'Title Tag Generator - Create SEO Title Tags',
    seoDescription: 'Generate SEO-optimized HTML title tags. Create title tags with proper length and formatting for search engine display.',
    h1: 'Generate SEO Title Tags',
    intro: 'Generate properly formatted HTML title tags for web pages. Automatically truncates long titles to fit search engine display limits and provides HTML output. Create effective title tags that improve search visibility and click-through rates.',
    keywords: ['title tag generator', 'title generator', 'seo title', 'html title', 'title tag'],
    relatedTools: ['meta-description-generator', 'meta-tag-generator', 'serp-preview-tool'],
    tags: ['seo', 'title-tag', 'metadata', 'on-page-seo', 'generator', 'search']
  },
  {
    slug: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    shortDescription: 'Remove double spaces and extra whitespace',
    categorySlug: 'text-tools',
    seoTitle: 'Remove Extra Spaces - Clean Extra Whitespace',
    seoDescription: 'Remove extra spaces, double spaces, and excess whitespace from text. Clean text formatting and normalize spacing.',
    h1: 'Remove Extra Spaces from Text',
    intro: 'Remove double spaces, extra whitespace, and normalize text spacing. Clean up text with too many spaces between words, remove tabs, and fix spacing issues from copied content. Essential for cleaning text from various sources.',
    keywords: ['remove extra spaces', 'remove double spaces', 'extra whitespace', 'space remover', 'clean spacing'],
    relatedTools: ['clean-copied-text', 'remove-line-breaks'],
    tags: ['text', 'whitespace', 'text-cleanup', 'spacing', 'formatting', 'cleanup']
  },
  {
    slug: 'clean-copied-text',
    name: 'Clean Copied Text',
    shortDescription: 'Clean text copied from PDFs and websites',
    categorySlug: 'text-tools',
    seoTitle: 'Clean Copied Text - Fix PDF and Website Text',
    seoDescription: 'Clean text copied from PDFs, websites, and documents. Remove weird spacing, strange characters, and formatting artifacts.',
    h1: 'Clean Text Copied from PDFs',
    intro: 'Clean text copied from PDFs, websites, and documents by removing strange characters, fixing spacing issues, and normalizing formatting. Remove non-ASCII characters, extra spaces, and line break problems common when copying from various sources.',
    keywords: ['clean copied text', 'pdf text cleaner', 'clean paste', 'text cleaner', 'remove artifacts'],
    relatedTools: ['remove-extra-spaces', 'paragraph-reformatter'],
    tags: ['text', 'text-cleanup', 'pdf', 'formatting', 'paste', 'cleanup']
  },
  {
    slug: 'paragraph-reformatter',
    name: 'Paragraph Reformatter',
    shortDescription: 'Reformat paragraphs with proper spacing',
    categorySlug: 'text-tools',
    seoTitle: 'Paragraph Reformatter - Fix Paragraph Formatting',
    seoDescription: 'Reformat paragraphs with proper spacing and line breaks. Fix paragraph structure and normalize text formatting.',
    h1: 'Reformat Text Paragraphs',
    intro: 'Reformat paragraphs by normalizing spacing, combining broken lines, and structuring text properly. Fix paragraphs that were split incorrectly, combine sentences on separate lines, and ensure proper paragraph breaks.',
    keywords: ['paragraph formatter', 'reformat paragraphs', 'paragraph spacing', 'text formatter', 'fix paragraphs'],
    relatedTools: ['clean-copied-text', 'remove-extra-spaces', 'sentence-capitalizer'],
    tags: ['text', 'paragraphs', 'formatting', 'text-cleanup', 'writer', 'cleanup']
  },
  {
    slug: 'sentence-capitalizer',
    name: 'Sentence Capitalizer',
    shortDescription: 'Capitalize the first letter of every sentence',
    categorySlug: 'text-tools',
    seoTitle: 'Sentence Capitalizer - Fix Sentence Capitalization',
    seoDescription: 'Automatically capitalize the first letter of every sentence. Fix sentence capitalization in text that is all lowercase.',
    h1: 'Capitalize Sentences Automatically',
    intro: 'Automatically capitalize the first letter of every sentence in text. Fix text that is all lowercase or has inconsistent capitalization. Properly capitalizes after periods, question marks, and exclamation points.',
    keywords: ['sentence capitalizer', 'capitalize sentences', 'fix capitalization', 'sentence caps', 'auto capitalize'],
    relatedTools: ['text-case-converter', 'paragraph-reformatter', 'clean-copied-text'],
    tags: ['text', 'capitalization', 'formatting', 'writer', 'grammar', 'text-cleanup']
  },
  {
    slug: 'text-compare',
    name: 'Text Compare Tool',
    shortDescription: 'Compare two texts and highlight differences',
    categorySlug: 'text-tools',
    seoTitle: 'Text Compare Tool - Compare Two Texts Online',
    seoDescription: 'Compare two texts line by line and find differences. Highlight added, removed, and changed lines between text versions.',
    h1: 'Compare Two Texts Line by Line',
    intro: 'Compare two versions of text to find differences including added lines, removed lines, and changed content. Useful for comparing document revisions, code changes, or any text where you need to identify what changed between versions.',
    keywords: ['text compare', 'compare text', 'text diff', 'text comparison', 'find differences'],
    relatedTools: ['duplicate-line-remover', 'word-counter', 'paragraph-reformatter'],
    tags: ['text', 'diff', 'comparison', 'editing', 'developer', 'version-control']
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    shortDescription: 'Count characters with and without spaces',
    categorySlug: 'text-tools',
    seoTitle: 'Character Counter - Count Characters Online',
    seoDescription: 'Count characters in text with and without spaces. Check character limits for Twitter, SMS, meta descriptions, and more.',
    h1: 'Count Characters in Text',
    intro: 'Count all characters in your text including spaces, letters, numbers, and punctuation. Get both character count with spaces and without spaces to meet platform-specific limits. Essential for Twitter posts, SMS messages, meta descriptions, and any context with character restrictions.',
    keywords: ['character counter', 'count characters', 'character count', 'text length', 'character limit'],
    relatedTools: ['word-counter', 'text-case-converter', 'remove-extra-spaces'],
    tags: ['text', 'character-count', 'counter', 'writer', 'social-media', 'word-count']
  },
  {
    slug: 'remove-empty-lines',
    name: 'Remove Empty Lines',
    shortDescription: 'Delete all blank lines from text',
    categorySlug: 'text-tools',
    seoTitle: 'Remove Empty Lines – OneToolFix',
    seoDescription: 'Remove empty lines and blank lines from text instantly. Clean up text by deleting all blank lines while keeping content lines intact.',
    h1: 'Remove Empty Lines Tool',
    intro: 'Remove all empty and blank lines from text to eliminate unwanted spacing and clean up content formatting. Useful for cleaning data files, code snippets, lists, and text copied from various sources that contain excessive blank lines.',
    keywords: ['remove empty lines', 'delete blank lines', 'remove blank lines', 'clean text', 'line remover'],
    relatedTools: ['remove-line-breaks', 'duplicate-line-remover', 'clean-copied-text'],
    tags: ['text', 'lines', 'text-cleanup', 'formatting', 'data-cleanup', 'cleanup']
  },
  {
    slug: 'reverse-text-generator',
    name: 'Reverse Text Generator',
    shortDescription: 'Reverse the order of characters in text',
    categorySlug: 'text-tools',
    seoTitle: 'Reverse Text Generator – OneToolFix',
    seoDescription: 'Reverse text characters instantly. Flip text backwards for creative effects, encoding, or fun text transformations.',
    h1: 'Reverse Text Generator Tool',
    intro: 'Reverse the order of characters in text to create backwards text. Useful for creative text effects, simple encoding, puzzle creation, or just for fun. Works with any text length and processes instantly in your browser.',
    keywords: ['reverse text', 'backwards text', 'flip text', 'text reverser', 'reverse string'],
    relatedTools: ['text-case-converter', 'text-sorter', 'random-text-generator'],
    tags: ['text', 'reverse', 'fun', 'generator', 'transformation', 'text']
  },
  {
    slug: 'text-sorter',
    name: 'Text Sorter',
    shortDescription: 'Sort lines alphabetically A-Z or Z-A',
    categorySlug: 'text-tools',
    seoTitle: 'Text Sorter – OneToolFix',
    seoDescription: 'Sort text lines alphabetically from A to Z or Z to A. Organize lists, names, data, and content in alphabetical order instantly.',
    h1: 'Text Sorter Tool',
    intro: 'Sort text lines in alphabetical order from A to Z or reverse from Z to A. Perfect for organizing lists, sorting names, arranging data, and putting content in alphabetical order. Supports case-sensitive and case-insensitive sorting options.',
    keywords: ['text sorter', 'alphabetical sort', 'sort lines', 'alphabetize text', 'line sorter'],
    relatedTools: ['duplicate-line-remover', 'reverse-text-generator', 'text-list-formatter'],
    tags: ['text', 'sorting', 'list', 'alphabetical', 'data-cleanup', 'organization']
  },
  {
    slug: 'find-and-replace',
    name: 'Find and Replace',
    shortDescription: 'Search for text and replace it instantly',
    categorySlug: 'text-tools',
    seoTitle: 'Find and Replace – OneToolFix',
    seoDescription: 'Find and replace text instantly in any content. Search for words or phrases and replace them all at once with case-sensitive options.',
    h1: 'Find and Replace Tool',
    intro: 'Find and replace text within content instantly. Search for specific words, phrases, or patterns and replace them all at once. Supports case-sensitive searching and multiple replacements. Essential for bulk text editing, content updates, and fixing repeated errors.',
    keywords: ['find and replace', 'search and replace', 'text replace', 'bulk replace', 'find replace tool'],
    relatedTools: ['remove-duplicate-words', 'text-compare', 'text-case-converter'],
    tags: ['text', 'editing', 'find-replace', 'transformation', 'writer', 'bulk-edit']
  },
  {
    slug: 'random-text-generator',
    name: 'Random Text Generator',
    shortDescription: 'Randomize the order of text lines',
    categorySlug: 'text-tools',
    seoTitle: 'Random Text Generator – OneToolFix',
    seoDescription: 'Randomize text lines instantly. Shuffle list items, randomize order, and create random arrangements of text lines.',
    h1: 'Random Text Generator Tool',
    intro: 'Randomize the order of text lines to shuffle lists, create random arrangements, or mix up content order. Perfect for creating random lists, shuffling quiz questions, randomizing participant orders, or generating unpredictable sequences from your text.',
    keywords: ['random text generator', 'randomize lines', 'shuffle text', 'random list', 'text shuffler'],
    relatedTools: ['text-sorter', 'reverse-text-generator', 'duplicate-line-remover'],
    tags: ['text', 'random', 'generator', 'list', 'fun', 'shuffle']
  },
  {
    slug: 'remove-duplicate-words',
    name: 'Remove Duplicate Words',
    shortDescription: 'Remove repeated words from text',
    categorySlug: 'text-tools',
    seoTitle: 'Remove Duplicate Words – OneToolFix',
    seoDescription: 'Remove duplicate words from text instantly. Clean up repeated words and keep only unique words in your content.',
    h1: 'Remove Duplicate Words Tool',
    intro: 'Remove duplicate words from text to eliminate repetition and keep only unique words. Useful for cleaning up text with accidental word repetition, creating word lists, or removing redundancy from content. Preserves the first occurrence of each word.',
    keywords: ['remove duplicate words', 'duplicate word remover', 'unique words', 'remove repeated words', 'word deduplication'],
    relatedTools: ['duplicate-line-remover', 'find-and-replace', 'word-counter'],
    tags: ['text', 'deduplication', 'words', 'text-cleanup', 'writer', 'cleanup']
  },
  {
    slug: 'line-number-generator',
    name: 'Line Number Generator',
    shortDescription: 'Add line numbers to text',
    categorySlug: 'text-tools',
    seoTitle: 'Line Number Generator – OneToolFix',
    seoDescription: 'Add line numbers to text automatically. Number each line of text for documentation, code snippets, or reference purposes.',
    h1: 'Line Number Generator Tool',
    intro: 'Add line numbers to text automatically to create numbered lists, reference lines in documentation, or number code snippets. Choose your numbering format and starting number. Useful for documentation, code reviews, and any content that needs line-by-line references.',
    keywords: ['line numbers', 'add line numbers', 'number lines', 'line numbering', 'numbered text'],
    relatedTools: ['text-list-formatter', 'text-sorter', 'duplicate-line-remover'],
    tags: ['text', 'lines', 'numbering', 'documentation', 'developer', 'formatting']
  },
  {
    slug: 'text-list-formatter',
    name: 'Text List Formatter',
    shortDescription: 'Convert text into numbered or bullet lists',
    categorySlug: 'text-tools',
    seoTitle: 'Text List Formatter – OneToolFix',
    seoDescription: 'Format text as numbered lists or bullet lists. Convert plain text lines into organized list formats instantly.',
    h1: 'Text List Formatter Tool',
    intro: 'Convert text lines into formatted lists including numbered lists, bullet lists, and custom list formats. Perfect for organizing content, creating structured lists, or formatting text for documents and presentations. Supports multiple list styles and custom prefixes.',
    keywords: ['list formatter', 'bullet list', 'numbered list', 'format list', 'list creator'],
    relatedTools: ['line-number-generator', 'text-sorter', 'paragraph-reformatter'],
    tags: ['text', 'list', 'formatting', 'writer', 'bullet-points', 'organization']
  },
  {
    slug: 'sentence-splitter',
    name: 'Sentence Splitter',
    shortDescription: 'Split paragraphs into individual sentences',
    categorySlug: 'text-tools',
    seoTitle: 'Sentence Splitter – OneToolFix',
    seoDescription: 'Split text into individual sentences. Break paragraphs apart and separate sentences onto individual lines instantly.',
    h1: 'Sentence Splitter Tool',
    intro: 'Split paragraphs into individual sentences with each sentence on its own line. Useful for analyzing text structure, counting sentences, editing individual sentences, or preparing content for translation. Automatically detects sentence boundaries based on punctuation.',
    keywords: ['sentence splitter', 'split sentences', 'sentence separator', 'break sentences', 'sentence parser'],
    relatedTools: ['paragraph-reformatter', 'word-counter', 'sentence-capitalizer'],
    tags: ['text', 'sentences', 'parser', 'writer', 'analysis', 'formatting']
  },
  {
    slug: 'clean-chatgpt-text',
    name: 'Clean ChatGPT Text',
    shortDescription: 'Remove markdown formatting from ChatGPT and AI-generated text',
    categorySlug: 'ai-text-tools',
    seoTitle: 'Clean ChatGPT Formatting – OneToolFix',
    seoDescription: 'Remove ChatGPT formatting, markdown, and styling from AI-generated text. Convert ChatGPT output to clean plain text for documents, emails, and professional use.',
    h1: 'Clean ChatGPT Text',
    intro: 'Remove markdown formatting and styling from ChatGPT responses to get clean, professional plain text.',
    keywords: ['clean chatgpt text', 'remove chatgpt formatting', 'chatgpt to plain text', 'ai text cleaner', 'remove markdown from ai'],
    relatedTools: ['chatgpt-to-plain-text', 'remove-markdown-formatting', 'clean-ai-text'],
    tags: ['ai', 'chatgpt', 'text-cleanup', 'markdown', 'plain-text', 'formatting'],
    longTailData: {
      mainToolName: 'ChatGPT to Plain Text',
      mainToolSlug: 'chatgpt-to-plain-text',
      whatItDoes: 'This tool strips all markdown formatting from ChatGPT output including asterisks for bold and italic text, hashtags for headers, markdown lists, code block indicators, and other syntax markers. Transform AI-generated text with formatting into clean plain text suitable for documents, emails, presentations, and professional communication. Works with ChatGPT, Claude, and other AI tools that use markdown formatting.',
      howToUse: [
        'Copy the response from ChatGPT that contains formatting',
        'Paste it into the input area above',
        'The tool automatically removes all markdown syntax',
        'Review the clean plain text output',
        'Copy the cleaned text and use it in your document or email'
      ],
      example: {
        title: 'Preparing ChatGPT Content for a Business Email',
        description: 'You asked ChatGPT to draft an email and got a response with bold text marked by **asterisks**, bullet points with hyphens, and various markdown formatting. You need plain text to paste into your email client. Copy the ChatGPT response, paste it into this tool, and get clean plain text with all markdown removed. The content remains the same but without any formatting syntax, making it perfect for your email.'
      },
      whyUseful: [
        'Remove distracting markdown syntax from AI-generated content',
        'Prepare ChatGPT responses for use in emails and documents',
        'Clean text for pasting into platforms that do not support markdown',
        'Make AI output look professional without formatting marks',
        'Save time manually removing asterisks, hashtags, and other symbols',
        'Ensure text appears correctly in any application or platform',
        'Streamline workflow when using AI for content generation'
      ]
    }
  },
  {
    slug: 'fix-copy-paste-formatting',
    name: 'Fix Copy Paste Formatting',
    shortDescription: 'Fix formatting issues when copying and pasting text from any source',
    categorySlug: 'text-tools',
    seoTitle: 'Fix Copy Paste Formatting – OneToolFix',
    seoDescription: 'Fix formatting issues when copying and pasting text. Remove unwanted styling, clean up spacing, and normalize text from PDFs, websites, and documents.',
    h1: 'Fix Copy Paste Formatting',
    intro: 'Clean up text copied from PDFs, websites, and documents to remove formatting issues and unwanted styling.',
    keywords: ['fix copy paste formatting', 'clean pasted text', 'remove paste formatting', 'fix copied text', 'clean clipboard text'],
    relatedTools: ['clean-copied-text', 'remove-extra-spaces', 'remove-line-breaks'],
    tags: ['text', 'text-cleanup', 'pdf', 'formatting', 'paste', 'clipboard'],
    longTailData: {
      mainToolName: 'Clean Copied Text',
      mainToolSlug: 'clean-copied-text',
      whatItDoes: 'This tool fixes common formatting problems that occur when copying and pasting text between applications. It removes hidden HTML tags, normalizes spacing and line breaks, strips unwanted styling, eliminates special characters that cause display issues, and converts formatted text to clean plain text. Perfect for cleaning content copied from PDFs, web pages, Word documents, emails, and other sources that introduce formatting artifacts.',
      howToUse: [
        'Copy text from any source like a PDF, website, or document',
        'Paste the text into the input area above',
        'The tool automatically cleans all formatting issues',
        'Review the cleaned text with proper spacing and structure',
        'Copy the fixed text and paste it into your destination document'
      ],
      example: {
        title: 'Cleaning PDF Research Content',
        description: 'You are writing a report and need to include information from a research PDF. When you copy text from the PDF and paste it into Word, you get bizarre spacing, broken lines ending mid-sentence, and weird characters. Instead of manually fixing hundreds of errors, paste the messy PDF text into this tool. It instantly removes formatting problems, fixes spacing, and normalizes line breaks. Copy the cleaned result and paste it into your report with proper formatting.'
      },
      whyUseful: [
        'Save hours of manual formatting cleanup',
        'Fix PDF copy-paste issues that break text into fragments',
        'Remove hidden HTML and styling from web content',
        'Normalize spacing from various source applications',
        'Eliminate special characters that cause display problems',
        'Prepare content for professional documents without formatting artifacts',
        'Streamline workflow when gathering content from multiple sources'
      ]
    }
  },
  {
    slug: 'format-json-online',
    name: 'Format JSON Online',
    shortDescription: 'Format and beautify JSON with proper indentation in your browser',
    categorySlug: 'data-tools',
    seoTitle: 'Format JSON Online – OneToolFix',
    seoDescription: 'Format JSON online with proper indentation and line breaks. Beautify minified JSON, validate syntax, and make JSON readable instantly in your browser.',
    h1: 'Format JSON Online',
    intro: 'Format and beautify JSON with proper indentation instantly in your browser without uploading data to servers.',
    keywords: ['format json online', 'json formatter', 'beautify json', 'json beautifier', 'pretty print json'],
    relatedTools: ['json-formatter', 'json-validator', 'json-minifier'],
    tags: ['json', 'data', 'developer', 'formatter', 'beautifier', 'api'],
    longTailData: {
      mainToolName: 'JSON Formatter',
      mainToolSlug: 'json-formatter',
      whatItDoes: 'This online JSON formatter takes minified or poorly formatted JSON and transforms it into clean, readable JSON with proper indentation, line breaks, and structure. Perfect for debugging API responses, inspecting configuration files, analyzing data exports, and understanding complex JSON structures. The tool validates syntax while formatting, catching errors like missing commas or unclosed brackets that prevent JSON from parsing correctly.',
      howToUse: [
        'Copy minified or unformatted JSON from an API response, file, or tool',
        'Paste the JSON into the input area above',
        'The tool instantly formats it with proper indentation',
        'Review the formatted JSON structure',
        'Copy the readable JSON for debugging or documentation',
        'If syntax errors exist, the tool shows what needs fixing'
      ],
      example: {
        title: 'Debugging an API Response',
        description: 'You receive an API response with JSON data compressed into a single unreadable line. You need to understand the data structure to integrate it into your application. Paste the minified JSON into this formatter and instantly see it transformed with clear indentation, nested objects properly aligned, and arrays displayed vertically. Now you can easily identify the fields you need, understand the hierarchy, and write code to parse the response correctly.'
      },
      whyUseful: [
        'Make minified JSON readable without installing software',
        'Debug API responses by seeing clear data structure',
        'Validate JSON syntax and identify errors instantly',
        'Understand complex nested JSON hierarchies',
        'Analyze configuration files and data exports',
        'Save time compared to manual formatting or installing tools',
        'Work with JSON on any device with a browser',
        'Maintain data privacy with browser-only processing'
      ]
    }
  },
  {
    slug: 'remove-double-spaces',
    name: 'Remove Double Spaces',
    shortDescription: 'Remove double spaces and extra spacing from text instantly',
    categorySlug: 'text-tools',
    seoTitle: 'Remove Double Spaces from Text – OneToolFix',
    seoDescription: 'Remove double spaces and extra spacing from text instantly. Clean up multiple spaces between words, fix spacing errors, and normalize whitespace in documents.',
    h1: 'Remove Double Spaces from Text',
    intro: 'Instantly remove double spaces and extra spacing from text to create clean, properly formatted documents.',
    keywords: ['remove double spaces', 'fix spacing', 'delete extra spaces', 'clean spacing', 'remove multiple spaces'],
    relatedTools: ['remove-extra-spaces', 'clean-copied-text', 'remove-line-breaks'],
    tags: ['text', 'whitespace', 'text-cleanup', 'spacing', 'formatting', 'cleanup'],
    longTailData: {
      mainToolName: 'Remove Extra Spaces',
      mainToolSlug: 'remove-extra-spaces',
      whatItDoes: 'This tool scans your text and removes all instances of double spaces and multiple consecutive spaces, replacing them with single spaces. Perfect for cleaning up documents copied from PDFs, fixing old typing habits that use double spaces after periods, normalizing whitespace from various sources, and ensuring consistent spacing throughout your content.',
      howToUse: [
        'Paste your text with double spaces into the input area',
        'The tool automatically detects and removes all extra spaces',
        'Review the cleaned text with single spacing between words',
        'Copy the corrected text for use in your document',
        'Repeat for additional content that needs spacing cleanup'
      ],
      example: {
        title: 'Cleaning PDF Content',
        description: 'You copied several paragraphs from a PDF for a report, but the text contains random double and triple spaces throughout. Paste the messy text into this tool, and it instantly removes all extra spaces, leaving clean text with single spaces between words. Copy the result and paste it into your document, saving the time and tedium of manually finding and fixing each spacing error.'
      },
      whyUseful: [
        'Clean up text copied from PDFs that often contains spacing errors',
        'Fix documents that use old double-space-after-period convention',
        'Normalize spacing when combining text from multiple sources',
        'Improve document appearance and professionalism',
        'Save time compared to manual find-and-replace operations',
        'Ensure consistent spacing throughout long documents',
        'Prepare text for publishing or submission with proper formatting'
      ]
    }
  },
  {
    slug: 'essay-word-counter',
    name: 'Essay Word Counter',
    shortDescription: 'Count words, characters, and paragraphs in essays for academic writing',
    categorySlug: 'text-tools',
    seoTitle: 'Essay Word Counter – OneToolFix',
    seoDescription: 'Count words, characters, and paragraphs in essays instantly. Check essay length requirements, track word counts for academic writing, and ensure proper essay structure.',
    h1: 'Essay Word Counter',
    intro: 'Count words, characters, sentences, and paragraphs in your essays instantly to meet academic writing requirements and track your progress.',
    keywords: ['essay word counter', 'academic word count', 'essay length checker', 'paper word counter', 'student word count tool'],
    relatedTools: ['word-counter', 'text-case-converter', 'paragraph-reformatter'],
    tags: ['text', 'writing', 'word-count', 'counter', 'academic', 'character-count'],
    longTailData: {
      mainToolName: 'Word Counter',
      mainToolSlug: 'word-counter',
      whatItDoes: 'This essay word counter analyzes your academic writing to provide accurate word counts, character counts including and excluding spaces, sentence counts, paragraph counts, and estimated reading time. Perfect for students tracking essay length requirements for class assignments, college applications, standardized tests, and scholarship essays.',
      howToUse: [
        'Paste your essay text into the input area above',
        'The tool instantly counts words, characters, sentences, and paragraphs',
        'Review the statistics to check if you meet essay requirements',
        'Make edits to your essay and see counts update in real-time',
        'Use the results to ensure your essay meets length specifications'
      ],
      example: {
        title: 'College Application Essay',
        description: 'You are writing a college application essay with a strict 650-word limit. Paste your draft essay to get an instant word count. If you have 687 words, you know you need to cut 37 words to meet the requirement. Edit your essay while watching the word count decrease until you reach exactly 650 words or less.'
      },
      whyUseful: [
        'Meet exact word count requirements for assignments and applications',
        'Track your writing progress as you draft essays',
        'Ensure essays fit within strict length limits for standardized tests',
        'Verify character counts for essays with character-based limits',
        'Check sentence and paragraph counts for structural requirements',
        'Avoid penalties for exceeding maximum word counts',
        'Save time compared to manual counting or word processor tools'
      ]
    }
  },
  {
    slug: 'linkedin-word-counter',
    name: 'LinkedIn Post Word Counter',
    shortDescription: 'Count characters and words in LinkedIn posts for optimal engagement',
    categorySlug: 'text-tools',
    seoTitle: 'LinkedIn Post Word Counter – OneToolFix',
    seoDescription: 'Count characters and words in LinkedIn posts. Check LinkedIn character limits, optimize post length, and track engagement-friendly post sizes for maximum reach.',
    h1: 'LinkedIn Post Word Counter',
    intro: 'Count words and characters in LinkedIn posts to optimize for engagement and stay within platform limits.',
    keywords: ['linkedin word counter', 'linkedin character counter', 'linkedin post length', 'linkedin text counter', 'linkedin character limit'],
    relatedTools: ['word-counter', 'text-case-converter', 'twitter-character-counter'],
    tags: ['text', 'social-media', 'character-count', 'counter', 'linkedin', 'word-count'],
    longTailData: {
      mainToolName: 'Word Counter',
      mainToolSlug: 'word-counter',
      whatItDoes: 'This LinkedIn post word counter tracks character count, word count, and helps you optimize post length for maximum engagement on LinkedIn. Check whether your post exceeds the 140-character preview limit, stays within the 3,000-character maximum, and falls in the optimal 1,300-2,000 character range for engagement. Perfect for LinkedIn content creators, social media managers, and professionals building thought leadership.',
      howToUse: [
        'Draft your LinkedIn post text',
        'Paste it into the input area to see character and word counts',
        'Check if you are under 140 characters for the preview or plan for See more',
        'Optimize your post to stay within the 3,000 character limit',
        'Aim for 1,300-2,000 characters for optimal engagement',
        'Copy your optimized post and publish to LinkedIn'
      ],
      example: {
        title: 'Crafting a Thought Leadership Post',
        description: 'You are sharing industry insights on LinkedIn and want to maximize engagement. Draft your post and check the character count. At 2,450 characters, you are well within the limit and in the engagement sweet spot. The first 140 characters contain your hook, ensuring readers see your key point before clicking See more. Your post balances depth with readability, setting you up for strong engagement.'
      },
      whyUseful: [
        'Ensure posts fit within LinkedIn 3,000 character limit',
        'Optimize first 140 characters for maximum preview impact',
        'Target the 1,300-2,000 character sweet spot for engagement',
        'Balance detailed content with reader attention spans',
        'Track character usage while including hashtags and mentions',
        'Avoid truncation that cuts off important information',
        'Plan content strategy based on data-driven post lengths'
      ]
    }
  },
  {
    slug: 'twitter-character-counter',
    name: 'Twitter Character Counter',
    shortDescription: 'Count characters in tweets to stay within the 280 character limit',
    categorySlug: 'text-tools',
    seoTitle: 'Twitter Character Counter – OneToolFix',
    seoDescription: 'Count characters in tweets to stay within Twitter 280 character limit. Check tweet length, track character counts, and optimize posts for Twitter and X platform.',
    h1: 'Twitter Character Counter',
    intro: 'Count characters in your tweets to ensure they fit within Twitter 280 character limit or make full use of available space.',
    keywords: ['twitter character counter', 'tweet counter', 'x character counter', 'twitter length checker', '280 character limit'],
    relatedTools: ['word-counter', 'text-case-converter', 'linkedin-word-counter'],
    tags: ['text', 'social-media', 'character-count', 'counter', 'twitter', 'word-count'],
    longTailData: {
      mainToolName: 'Word Counter',
      mainToolSlug: 'word-counter',
      whatItDoes: 'This Twitter character counter provides accurate character counts for tweets and X platform posts. Check character count including spaces, track your position relative to the 280 character limit, and optimize your tweets to convey maximum information within platform constraints. Essential for social media managers, marketers, and anyone crafting effective tweets.',
      howToUse: [
        'Type or paste your tweet text into the input area above',
        'View the character count in real-time as you type',
        'Check that your tweet stays within 280 characters',
        'Edit your tweet to fit the limit if needed',
        'Copy your optimized tweet and post directly to Twitter or X'
      ],
      example: {
        title: 'Crafting a Product Launch Tweet',
        description: 'You are announcing a new product launch and want to include the product name, key benefit, launch date, and hashtags. Draft your tweet and use the character counter to ensure everything fits within 280 characters. If you are at 295 characters, edit to remove less important words or shorten phrases until you reach exactly 280 characters while keeping the essential information.'
      },
      whyUseful: [
        'Ensure tweets fit within the 280 character limit before posting',
        'Maximize message impact by using available character space effectively',
        'Avoid cutting off important information mid-sentence',
        'Plan tweet threads by checking character counts for each tweet',
        'Optimize hashtag usage without exceeding character limits',
        'Draft tweets offline and verify length before posting',
        'Save time by getting instant feedback on tweet length'
      ]
    }
  },
  {
    slug: 'seo-title-checker',
    name: 'SEO Title Checker',
    shortDescription: 'Validate SEO title tag length for search engine display',
    categorySlug: 'seo-tools',
    seoTitle: 'SEO Title Checker – OneToolFix',
    seoDescription: 'Check SEO title tag length and validate for search engines. Ensure title tags display properly in Google search results without truncation.',
    h1: 'SEO Title Checker',
    intro: 'Validate SEO title tag length to ensure proper display in Google and other search engine results.',
    keywords: ['seo title checker', 'title tag validator', 'google title length', 'seo title length', 'title tag checker'],
    relatedTools: ['title-tag-length-checker', 'meta-tag-generator', 'meta-description-length-checker'],
    tags: ['seo', 'title-tag', 'metadata', 'on-page-seo', 'character-count', 'search'],
    longTailData: {
      mainToolName: 'Title Tag Length Checker',
      mainToolSlug: 'title-tag-length-checker',
      whatItDoes: 'This SEO title checker validates title tag length for search engine optimization. Check character count, estimate pixel width, and verify your titles fit within Google display limits. Get instant feedback on whether your title will show completely in search results or be truncated with an ellipsis. Essential for SEO professionals, content marketers, web developers, and anyone optimizing pages for search engines.',
      howToUse: [
        'Enter or paste your proposed title tag text',
        'View the character count instantly',
        'Check if the title fits within the 50-60 character optimal range',
        'See an estimate of pixel width for more accurate validation',
        'Adjust your title if needed to fit within limits',
        'Use the optimized title in your page HTML'
      ],
      example: {
        title: 'Optimizing a Product Page Title',
        description: 'You are launching a new product page and wrote a title tag: Best Wireless Bluetooth Headphones with Noise Cancellation and 30 Hour Battery Life - Brand Name. At 98 characters, this title will be severely truncated in search results. The checker shows you exceeded the limit by almost 40 characters. You revise to: Wireless Bluetooth Headphones - 30 Hour Battery | Brand. At 57 characters, this fits perfectly, includes key information, and displays fully in search results.'
      },
      whyUseful: [
        'Ensure title tags display fully in Google search results',
        'Avoid truncation that cuts off important keywords or brand names',
        'Optimize titles for maximum click-through rate',
        'Follow SEO best practices for on-page optimization',
        'Save time by checking length before publishing pages',
        'Improve search result appearance and professionalism',
        'Validate titles during content creation workflow',
        'Test multiple title variations to find the best fit'
      ]
    }
  }
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find(tool => tool.slug === slug);
}

export function getToolsByCategory(categorySlug: string): Tool[] {
  return tools.filter(tool => tool.categorySlug === categorySlug);
}

export function getRelatedTools(toolSlug: string): Tool[] {
  const tool = getToolBySlug(toolSlug);
  if (!tool) return [];

  return tool.relatedTools
    .map(slug => getToolBySlug(slug))
    .filter((t): t is Tool => t !== undefined);
}

export function getSmartRelatedTools(toolSlug: string, limit: number = 6): Tool[] {
  const source = getToolBySlug(toolSlug);
  if (!source) return [];

  const WEIGHT_TAG_OVERLAP = 3;
  const WEIGHT_SAME_CATEGORY = 2;
  const WEIGHT_EXPLICIT_RELATED = 1;

  const sourceTags = new Set(source.tags);
  const sourceRelated = new Set(source.relatedTools);

  const scored = tools
    .filter(t => t.slug !== toolSlug)
    .map(t => {
      let score = 0;

      let tagOverlap = 0;
      for (const tag of t.tags) {
        if (sourceTags.has(tag)) tagOverlap++;
      }
      score += tagOverlap * WEIGHT_TAG_OVERLAP;

      if (t.categorySlug === source.categorySlug) {
        score += WEIGHT_SAME_CATEGORY;
      }

      if (sourceRelated.has(t.slug)) {
        score += WEIGHT_EXPLICIT_RELATED;
      }

      return { tool: t, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ tool }) => tool);

  if (scored.length < limit) {
    const seenSlugs = new Set([toolSlug, ...scored.map(t => t.slug)]);
    const fallback = tools
      .filter(t => t.categorySlug === source.categorySlug && !seenSlugs.has(t.slug))
      .slice(0, limit - scored.length);
    return [...scored, ...fallback];
  }

  return scored;
}

export function getPopularTools(limit: number = 6): Tool[] {
  const popularSlugs = [
    'word-counter',
    'json-formatter',
    'remove-markdown-formatting',
    'meta-tag-generator',
    'text-case-converter',
    'csv-to-json-converter',
    'title-tag-length-checker',
    'clean-ai-text',
    'chatgpt-to-plain-text',
    'json-validator'
  ];

  return popularSlugs
    .slice(0, limit)
    .map(slug => getToolBySlug(slug))
    .filter((t): t is Tool => t !== undefined);
}

export function getAllTools(): Tool[] {
  return tools;
}

const SITE_LAUNCH_DATE = '2024-09-01';
const TOOLS_BATCH_2_DATE = '2024-11-15';
const TOOLS_BATCH_3_DATE = '2025-01-10';
const AI_TOOLS_DATE = '2025-02-20';
const TAG_REFACTOR_DATE = '2025-03-10';

const toolUpdatedAtMap: Record<string, string> = {
  'word-counter': TOOLS_BATCH_2_DATE,
  'text-case-converter': TOOLS_BATCH_2_DATE,
  'character-counter': TOOLS_BATCH_2_DATE,
  'remove-line-breaks': SITE_LAUNCH_DATE,
  'duplicate-line-remover': SITE_LAUNCH_DATE,
  'remove-extra-spaces': SITE_LAUNCH_DATE,
  'clean-copied-text': SITE_LAUNCH_DATE,
  'paragraph-reformatter': SITE_LAUNCH_DATE,
  'sentence-capitalizer': SITE_LAUNCH_DATE,
  'remove-empty-lines': TOOLS_BATCH_2_DATE,
  'reverse-text-generator': TOOLS_BATCH_2_DATE,
  'text-sorter': TOOLS_BATCH_2_DATE,
  'find-and-replace': TOOLS_BATCH_2_DATE,
  'random-text-generator': TOOLS_BATCH_2_DATE,
  'remove-duplicate-words': TOOLS_BATCH_2_DATE,
  'line-number-generator': TOOLS_BATCH_2_DATE,
  'text-list-formatter': TOOLS_BATCH_2_DATE,
  'sentence-splitter': TOOLS_BATCH_2_DATE,
  'text-compare': TOOLS_BATCH_3_DATE,
  'remove-markdown-formatting': SITE_LAUNCH_DATE,
  'smart-quote-converter': SITE_LAUNCH_DATE,
  'json-validator': SITE_LAUNCH_DATE,
  'json-formatter': SITE_LAUNCH_DATE,
  'json-minifier': SITE_LAUNCH_DATE,
  'csv-to-json-converter': SITE_LAUNCH_DATE,
  'json-to-csv-converter': SITE_LAUNCH_DATE,
  'xml-formatter': TOOLS_BATCH_2_DATE,
  'xml-to-json-converter': TOOLS_BATCH_2_DATE,
  'yaml-to-json-converter': TOOLS_BATCH_2_DATE,
  'json-to-yaml-converter': TOOLS_BATCH_2_DATE,
  'timestamp-converter': TOOLS_BATCH_2_DATE,
  'url-query-parser': TOOLS_BATCH_2_DATE,
  'base64-encoder-decoder': TOOLS_BATCH_2_DATE,
  'json-beautifier': TOOLS_BATCH_3_DATE,
  'json-diff-tool': TOOLS_BATCH_3_DATE,
  'xml-validator': TOOLS_BATCH_3_DATE,
  'csv-formatter': TOOLS_BATCH_3_DATE,
  'csv-cleaner': TOOLS_BATCH_3_DATE,
  'csv-column-extractor': TOOLS_BATCH_3_DATE,
  'json-key-sorter': TOOLS_BATCH_3_DATE,
  'json-path-finder': TOOLS_BATCH_3_DATE,
  'base64-encoder': TOOLS_BATCH_3_DATE,
  'base64-decoder': TOOLS_BATCH_3_DATE,
  'data-table-generator': TOOLS_BATCH_3_DATE,
  'html-minifier': SITE_LAUNCH_DATE,
  'css-minifier': SITE_LAUNCH_DATE,
  'javascript-formatter': SITE_LAUNCH_DATE,
  'html-formatter': SITE_LAUNCH_DATE,
  'css-formatter': SITE_LAUNCH_DATE,
  'js-minifier': TOOLS_BATCH_2_DATE,
  'markdown-to-html': TOOLS_BATCH_2_DATE,
  'html-to-markdown': TOOLS_BATCH_2_DATE,
  'url-encoder-decoder': TOOLS_BATCH_2_DATE,
  'regex-tester': TOOLS_BATCH_2_DATE,
  'jwt-decoder': TOOLS_BATCH_3_DATE,
  'cron-expression-builder': TOOLS_BATCH_3_DATE,
  'html-escape-unescape': TOOLS_BATCH_3_DATE,
  'code-beautifier': TOOLS_BATCH_3_DATE,
  'regex-generator': TOOLS_BATCH_3_DATE,
  'color-converter': TOOLS_BATCH_3_DATE,
  'css-gradient-generator': TOOLS_BATCH_3_DATE,
  'css-box-shadow-generator': TOOLS_BATCH_3_DATE,
  'css-border-radius-generator': TOOLS_BATCH_3_DATE,
  'html-table-generator': TOOLS_BATCH_3_DATE,
  'sql-formatter': TOOLS_BATCH_3_DATE,
  'meta-tag-generator': SITE_LAUNCH_DATE,
  'title-tag-length-checker': SITE_LAUNCH_DATE,
  'meta-description-length-checker': SITE_LAUNCH_DATE,
  'open-graph-tag-preview': TOOLS_BATCH_2_DATE,
  'robots-meta-tag-generator': TOOLS_BATCH_2_DATE,
  'canonical-tag-generator': TOOLS_BATCH_2_DATE,
  'serp-preview-tool': TOOLS_BATCH_2_DATE,
  'open-graph-tag-generator': TOOLS_BATCH_2_DATE,
  'twitter-card-generator': TOOLS_BATCH_2_DATE,
  'html-sitemap-generator': TOOLS_BATCH_3_DATE,
  'keyword-density-checker': TOOLS_BATCH_3_DATE,
  'schema-markup-generator': TOOLS_BATCH_3_DATE,
  'faq-schema-generator': TOOLS_BATCH_3_DATE,
  'article-schema-generator': TOOLS_BATCH_3_DATE,
  'breadcrumb-schema-generator': TOOLS_BATCH_3_DATE,
  'heading-structure-analyzer': TOOLS_BATCH_3_DATE,
  'html-title-extractor': TOOLS_BATCH_3_DATE,
  'slug-generator': TOOLS_BATCH_3_DATE,
  'meta-description-generator': TOOLS_BATCH_3_DATE,
  'title-tag-generator': TOOLS_BATCH_3_DATE,
  'sitemap-xml-generator': TOOLS_BATCH_3_DATE,
  'redirect-rule-generator': TOOLS_BATCH_3_DATE,
  'robots-txt-generator': TOOLS_BATCH_2_DATE,
  'canonical-tag-checker': TOOLS_BATCH_2_DATE,
  'meta-tag-extractor': TOOLS_BATCH_2_DATE,
  'html-link-extractor': TOOLS_BATCH_2_DATE,
  'http-header-checker': TOOLS_BATCH_2_DATE,
  'url-redirect-checker': TOOLS_BATCH_2_DATE,
  'ssl-certificate-checker': TOOLS_BATCH_2_DATE,
  'website-status-checker': TOOLS_BATCH_2_DATE,
  'domain-age-checker': TOOLS_BATCH_3_DATE,
  'user-agent-parser': TOOLS_BATCH_3_DATE,
  'hreflang-tag-generator': TOOLS_BATCH_3_DATE,
  'cache-control-header-generator': TOOLS_BATCH_3_DATE,
  'clean-ai-text': AI_TOOLS_DATE,
  'remove-ai-formatting': AI_TOOLS_DATE,
  'chatgpt-to-plain-text': AI_TOOLS_DATE,
  'fix-ai-spacing': AI_TOOLS_DATE,
  'ai-paragraph-cleaner': AI_TOOLS_DATE,
  'ai-bullet-point-fixer': AI_TOOLS_DATE,
  'ai-essay-formatter': AI_TOOLS_DATE,
  'ai-markdown-remover': AI_TOOLS_DATE,
  'ai-text-humanizer': AI_TOOLS_DATE,
  'ai-line-break-fixer': AI_TOOLS_DATE,
  'ai-copy-cleaner': AI_TOOLS_DATE,
  'ai-text-simplifier': AI_TOOLS_DATE,
  'clean-chatgpt-text': AI_TOOLS_DATE,
  'fix-copy-paste-formatting': TOOLS_BATCH_3_DATE,
  'format-json-online': TOOLS_BATCH_3_DATE,
  'remove-double-spaces': TOOLS_BATCH_3_DATE,
  'essay-word-counter': TOOLS_BATCH_3_DATE,
  'linkedin-word-counter': TOOLS_BATCH_3_DATE,
  'twitter-character-counter': TOOLS_BATCH_3_DATE,
  'seo-title-checker': TOOLS_BATCH_3_DATE,
};

export function getToolUpdatedAt(slug: string): string {
  return toolUpdatedAtMap[slug] ?? TAG_REFACTOR_DATE;
}

export const ALIAS_TOOL_SLUGS = new Set([
  'clean-chatgpt-text',
  'fix-copy-paste-formatting',
  'format-json-online',
  'remove-double-spaces',
  'essay-word-counter',
  'linkedin-word-counter',
  'twitter-character-counter',
  'seo-title-checker',
]);

export function isAliasTool(slug: string): boolean {
  return ALIAS_TOOL_SLUGS.has(slug);
}

export function getCanonicalToolSlug(slug: string): string {
  const tool = getToolBySlug(slug);
  if (tool?.longTailData) {
    return tool.longTailData.mainToolSlug;
  }
  return slug;
}
