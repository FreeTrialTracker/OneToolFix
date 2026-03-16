import { getInlineLinksForToolPage } from '@/lib/contextualLinks';

interface ToolSEOContentProps {
  toolName: string;
  intro: string;
  categoryName?: string;
  toolSlug?: string;
}

export default function ToolSEOContent({ toolName, intro, categoryName, toolSlug }: ToolSEOContentProps) {
  const getToolSpecificContent = () => {
    const name = toolName.toLowerCase();

    if (name.includes('json')) {
      return {
        whatItDoes: {
          problem: 'JSON data often becomes unreadable when minified or poorly formatted, making debugging and editing difficult.',
          input: 'The tool accepts JSON strings of any size, whether compressed on a single line or already partially formatted.',
          output: 'properly formatted JSON with consistent indentation and syntax highlighting for easy reading',
          useCases: 'developers debugging API responses, data analysts preparing datasets, and anyone working with JSON configuration files'
        },
        steps: [
          'Paste or type your JSON data into the input field',
          'Click the format or validate button to process the data',
          'Review the formatted output with proper indentation and structure',
          'Copy the clean JSON or download it as a file for use in your project'
        ],
        example: {
          input: '{"name":"John","age":30,"city":"New York","active":true}',
          output: `{
  "name": "John",
  "age": 30,
  "city": "New York",
  "active": true
}`
        },
        benefits: [
          'Validate JSON syntax and identify errors instantly',
          'Format minified JSON for human readability',
          'Debug API responses and configuration files efficiently',
          'Prepare JSON data for documentation or presentations',
          'Ensure consistent formatting across team projects'
        ]
      };
    }

    if (name.includes('markdown')) {
      return {
        whatItDoes: {
          problem: 'Markdown formatting includes syntax characters that need removal when converting content to plain text for platforms that do not support markdown.',
          input: 'The tool processes markdown text containing headers, bold, italic, links, lists, code blocks, and other markdown syntax.',
          output: 'clean plain text with all markdown syntax removed while preserving the actual content',
          useCases: 'content writers preparing text for non-markdown platforms, developers extracting content from markdown files, and anyone repurposing markdown content'
        },
        steps: [
          'Paste markdown-formatted text into the input area',
          'Click the remove formatting button',
          'The tool instantly strips all markdown syntax characters',
          'Copy the clean plain text for use anywhere'
        ],
        example: {
          input: '# Heading\\n**Bold text** and *italic text*\\n- List item',
          output: 'Heading\nBold text and italic text\nList item'
        },
        benefits: [
          'Convert markdown to plain text in seconds',
          'Remove formatting from AI-generated content',
          'Prepare content for platforms without markdown support',
          'Extract text content from documentation files',
          'Clean up copied markdown for email or messaging'
        ]
      };
    }

    if (name.includes('meta') || name.includes('seo')) {
      return {
        whatItDoes: {
          problem: 'Creating properly formatted meta tags requires knowledge of HTML syntax and SEO best practices, which can be time-consuming and error-prone.',
          input: 'The tool accepts your page title, description, keywords, and other metadata you want to include.',
          output: 'properly formatted HTML meta tags ready to paste into your page head section',
          useCases: 'web developers optimizing pages for search engines, marketers improving site visibility, and content creators ensuring proper social media sharing'
        },
        steps: [
          'Enter your page title, description, and relevant keywords',
          'Optionally add Open Graph and Twitter Card information',
          'Generate the complete meta tag code',
          'Copy the HTML and paste it into your page head section'
        ],
        example: {
          input: 'Title: My Blog Post\nDescription: Learn about web development',
          output: '<meta name="description" content="Learn about web development">\n<title>My Blog Post</title>'
        },
        benefits: [
          'Generate SEO-optimized meta tags without HTML knowledge',
          'Ensure proper syntax and structure for all meta tags',
          'Include Open Graph tags for better social media sharing',
          'Save time with instant code generation',
          'Improve search engine visibility with correct metadata'
        ]
      };
    }

    if (name.includes('csv') || name.includes('xml') || name.includes('yaml') || name.includes('convert')) {
      return {
        whatItDoes: {
          problem: 'Different systems and tools require data in different formats, making manual conversion between formats tedious and error-prone.',
          input: 'The tool accepts data in various structured formats including CSV, JSON, XML, and YAML.',
          output: 'converted data in your target format with proper structure and syntax',
          useCases: 'developers integrating APIs, data analysts preparing datasets, and anyone migrating data between systems'
        },
        steps: [
          'Paste your source data into the input field',
          'Select the output format you need',
          'Click convert to transform the data instantly',
          'Copy or download the converted data for use in your project'
        ],
        example: {
          input: 'name,age,city\nJohn,30,NYC',
          output: '[{"name":"John","age":"30","city":"NYC"}]'
        },
        benefits: [
          'Convert between data formats in seconds',
          'Avoid manual reformatting and syntax errors',
          'Prepare data for API integration',
          'Transform datasets for different tools and platforms',
          'Validate data structure during conversion'
        ]
      };
    }

    if (name.includes('minif') || name.includes('compress')) {
      return {
        whatItDoes: {
          problem: 'Large code files slow down websites and applications. Minification removes unnecessary characters to reduce file size without changing functionality.',
          input: 'The tool accepts HTML, CSS, or JavaScript code in standard formatted text.',
          output: 'minified code with whitespace, comments, and unnecessary characters removed',
          useCases: 'web developers optimizing site performance, frontend engineers preparing production code, and anyone reducing page load times'
        },
        steps: [
          'Paste your HTML, CSS, or JavaScript code into the input',
          'Click the minify button to compress the code',
          'Review the minified output with significantly reduced file size',
          'Copy the optimized code for production use'
        ],
        example: {
          input: 'function hello() {\n  console.log("Hello");\n}',
          output: 'function hello(){console.log("Hello");}'
        },
        benefits: [
          'Reduce file sizes for faster page load times',
          'Optimize code for production deployment',
          'Improve website performance and Core Web Vitals',
          'Decrease bandwidth usage and hosting costs',
          'Prepare code for CDN distribution'
        ]
      };
    }

    if (name.includes('text') || name.includes('spacing') || name.includes('quote') || name.includes('case')) {
      return {
        whatItDoes: {
          problem: 'Text copied from various sources often contains formatting issues like extra spaces, inconsistent line breaks, or wrong quote styles.',
          input: 'The tool accepts any plain text or formatted text with spacing, capitalization, or quote issues.',
          output: 'cleaned text with consistent formatting and proper structure',
          useCases: 'content writers cleaning pasted text, developers preparing strings for code, and anyone fixing text formatting issues'
        },
        steps: [
          'Paste or type the text that needs formatting',
          'Choose your desired formatting option',
          'Click process to apply the formatting fixes',
          'Copy the cleaned text for immediate use'
        ],
        example: {
          input: 'hello   world  with   extra   spaces',
          output: 'hello world with extra spaces'
        },
        benefits: [
          'Fix formatting issues from copied text instantly',
          'Standardize text formatting across documents',
          'Remove extra spaces and normalize whitespace',
          'Convert between different quote and case styles',
          'Prepare text for publishing or data entry'
        ]
      };
    }

    if (name.includes('url') || name.includes('base64') || name.includes('encode') || name.includes('decode')) {
      return {
        whatItDoes: {
          problem: 'URLs and data often need encoding for safe transmission or decoding for readability. Manual encoding is complex and error-prone.',
          input: 'The tool accepts URLs, text strings, or encoded data that needs conversion.',
          output: 'properly encoded or decoded text ready for use in web applications',
          useCases: 'web developers handling URL parameters, API developers encoding data, and anyone working with web-safe text encoding'
        },
        steps: [
          'Enter the text or URL you need to encode or decode',
          'Select the encoding type (URL encoding, Base64, etc.)',
          'Click the encode or decode button',
          'Copy the result for use in your application or URL'
        ],
        example: {
          input: 'hello world',
          output: 'hello%20world'
        },
        benefits: [
          'Encode URLs and query parameters correctly',
          'Decode encoded text for readability',
          'Handle special characters safely in web applications',
          'Prepare data for API requests and responses',
          'Debug URL and encoding issues quickly'
        ]
      };
    }

    return {
      whatItDoes: {
        problem: 'Manual text processing and formatting takes time and is prone to errors, especially for repetitive tasks.',
        input: 'The tool accepts text or data that needs processing, transformation, or validation.',
        output: 'processed content that meets your formatting or conversion requirements',
        useCases: 'developers, writers, marketers, and anyone who works with text or structured data regularly'
      },
      steps: [
        'Enter or paste your content into the input field',
        'Configure any available options for your specific needs',
        'Click the process button to transform your content',
        'Copy the results or download them for use in your project'
      ],
      example: {
        input: 'Sample input text',
        output: 'Processed output text'
      },
      benefits: [
        'Process content instantly without manual work',
        'Ensure consistent formatting and structure',
        'Save time on repetitive text tasks',
        'Reduce errors from manual processing',
        'Access the tool from any device with a browser'
      ]
    };
  };

  const content = getToolSpecificContent();

  return (
    <div className="prose prose-gray max-w-none">
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">What This Tool Does</h2>
      <p className="text-gray-700 mb-4 leading-relaxed">
        {content.whatItDoes.problem} The {toolName} solves this by providing a fast, browser-based solution that {intro.toLowerCase().replace(/^[a-z]/, (c) => c.toUpperCase())}
      </p>
      <p className="text-gray-700 mb-4 leading-relaxed">
        {content.whatItDoes.input} The tool then produces {content.whatItDoes.output}. This makes it useful for {content.whatItDoes.useCases}.
      </p>
      <p className="text-gray-700 mb-6 leading-relaxed">
        All processing happens directly in your browser using JavaScript, which means your content never uploads to a server. This ensures complete privacy while delivering instant results. The tool works on desktop computers, tablets, and smartphones without requiring installation or registration.
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mb-4 mt-10">How to Use This Tool</h2>
      <p className="text-gray-700 mb-4 leading-relaxed">
        Using the {toolName} is straightforward and requires no technical knowledge. Follow these steps:
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-6 text-gray-700">
        {content.steps.map((step, index) => (
          <li key={index} className="leading-relaxed">{step}</li>
        ))}
      </ol>
      <p className="text-gray-700 mb-6 leading-relaxed">
        The entire process takes seconds. Since everything runs in your browser, you can use the tool offline after the initial page load. There are no file size limits imposed by servers, though very large files may take longer to process depending on your device capabilities.
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mb-4 mt-10">Example</h2>
      <p className="text-gray-700 mb-3 leading-relaxed">
        Here is a simple example showing what the {toolName} does:
      </p>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-3">
        <p className="text-sm font-semibold text-gray-600 mb-2">Input:</p>
        <pre className="text-sm text-gray-800 whitespace-pre-wrap break-words font-mono bg-white p-3 rounded border border-gray-200">
{content.example.input}
        </pre>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
        <p className="text-sm font-semibold text-gray-600 mb-2">Output:</p>
        <pre className="text-sm text-gray-800 whitespace-pre-wrap break-words font-mono bg-white p-3 rounded border border-gray-200">
{content.example.output}
        </pre>
      </div>
      <p className="text-gray-700 mb-6 leading-relaxed">
        As shown above, the tool transforms your input into the desired format quickly and accurately. You can process similar content by pasting it into the tool and clicking the appropriate button.
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mb-4 mt-10">Why This Tool Is Useful</h2>
      <p className="text-gray-700 mb-4 leading-relaxed">
        The {toolName} saves time and eliminates the need for manual formatting or complex software. It provides immediate results without requiring downloads, installations, or account creation.
      </p>
      <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
        {content.benefits.map((benefit, index) => (
          <li key={index} className="leading-relaxed">{benefit}</li>
        ))}
      </ul>
      <p className="text-gray-700 mb-6 leading-relaxed">
        Whether you need to {intro.toLowerCase()}, this tool streamlines the process with a clean interface focused on getting results quickly. Since it runs in your browser, you can bookmark the page and access it whenever needed without setup or configuration.
      </p>

      {toolSlug && (() => {
        const inlineLinks = getInlineLinksForToolPage(toolSlug, toolName);
        if (inlineLinks.length > 0) {
          return (
            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
              <p className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: inlineLinks[0] }} />
            </div>
          );
        }
        return null;
      })()}
    </div>
  );
}
