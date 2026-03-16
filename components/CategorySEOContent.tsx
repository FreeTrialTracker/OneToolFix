interface CategorySEOContentProps {
  categorySlug: string;
  categoryName: string;
  intro: string;
}

export default function CategorySEOContent({ categorySlug, categoryName, intro }: CategorySEOContentProps) {
  const getCategorySpecificContent = () => {
    switch (categorySlug) {
      case 'text-tools':
        return {
          useCases: [
            'Removing markdown formatting from AI-generated content or documentation',
            'Fixing spacing issues in text copied from PDFs or emails',
            'Converting text to different cases for social media posts or headlines',
            'Generating bold Unicode text for platforms without formatting options',
            'Converting between straight and curly quotes for typography',
            'Cleaning up extra line breaks from pasted content',
            'Removing duplicate lines from large text files or lists'
          ],
          choosingGuidance: {
            intro: 'Text tools solve different problems depending on the issue you face. Here is how to pick the right tool:',
            points: [
              'Use formatting removers when you need plain text without syntax or markup',
              'Use spacing fixers when content has irregular whitespace or line breaks',
              'Use case converters when you need consistent capitalization styles',
              'Use character generators when you need special Unicode text styles',
              'Use quote converters when switching between code and typography contexts',
              'Use cleanup tools when you need to remove duplicates or unwanted characters'
            ]
          },
          faqs: [
            {
              question: 'What can text tools help me clean up?',
              answer: 'Text tools handle common formatting issues like extra spaces, inconsistent line breaks, markdown syntax, wrong quote types, duplicate lines, and capitalization problems. They are useful for cleaning content copied from PDFs, emails, AI tools, and web pages.'
            },
            {
              question: 'Can I remove formatting from AI-generated text?',
              answer: 'Yes, text tools excel at cleaning AI-generated content. Many AI tools output markdown formatting or irregular spacing. Use markdown removal tools to strip formatting and spacing fixers to normalize whitespace.'
            },
            {
              question: 'Are text tools suitable for social media content?',
              answer: 'Absolutely. Text tools help prepare content for social platforms by removing unwanted formatting, generating Unicode text styles that work everywhere, and converting text to appropriate cases for headlines or usernames.'
            },
            {
              question: 'Can these tools handle large amounts of text?',
              answer: 'Yes, since processing happens in your browser, text tools can handle large files limited only by your device capabilities. Most common text documents process instantly on modern devices.'
            },
            {
              question: 'Do text tools work with non-English languages?',
              answer: 'Yes, most text tools work with any language that uses Unicode characters. Features like spacing fixes, line break removal, and duplicate detection work regardless of language.'
            }
          ]
        };

      case 'seo-tools':
        return {
          useCases: [
            'Writing and validating title tags for landing pages and blog posts',
            'Checking meta description length before publishing content',
            'Generating Open Graph tags for better social media sharing',
            'Creating schema markup for rich snippets in search results',
            'Previewing how pages will appear in search results',
            'Validating canonical tags to prevent duplicate content issues',
            'Creating clean URL slugs from page titles'
          ],
          choosingGuidance: {
            intro: 'SEO tools address different aspects of search optimization. Choose based on your specific need:',
            points: [
              'Use generators when creating new meta tags, schema markup, or structured data',
              'Use validators when checking existing tags meet length requirements',
              'Use preview tools when you want to see how content appears in search results',
              'Use checkers when auditing pages for SEO compliance',
              'Use formatters when cleaning up URLs or creating SEO-friendly slugs',
              'Use comparison tools when testing different meta descriptions or titles'
            ]
          },
          faqs: [
            {
              question: 'What are SEO tools used for?',
              answer: 'SEO tools help optimize web pages for search engines by generating properly formatted meta tags, validating content length, creating schema markup, and previewing how pages appear in search results. They ensure your content follows SEO best practices.'
            },
            {
              question: 'Can I create title tags and meta descriptions here?',
              answer: 'Yes, SEO tools include generators for creating properly formatted title tags and meta descriptions. They also validate length to ensure your tags display fully in search results without truncation.'
            },
            {
              question: 'Are these tools suitable for quick on-page SEO checks?',
              answer: 'Absolutely. SEO tools are designed for quick validation and generation tasks. Check title tag length in seconds, generate missing meta tags instantly, or preview Open Graph tags without deploying changes.'
            },
            {
              question: 'Do I need technical knowledge to use SEO tools?',
              answer: 'No technical expertise is required. SEO tools provide simple interfaces for generating and validating tags. They handle the technical formatting automatically while you focus on writing good content.'
            },
            {
              question: 'Will these tools improve my search rankings?',
              answer: 'SEO tools help you implement technical SEO best practices correctly, which is one factor in search rankings. Proper meta tags, schema markup, and optimized content structure contribute to better search visibility when combined with quality content.'
            }
          ]
        };

      case 'data-tools':
        return {
          useCases: [
            'Formatting minified JSON from APIs for readability and debugging',
            'Converting CSV exports to JSON for web application consumption',
            'Validating JSON structure before sending to APIs or databases',
            'Parsing and formatting XML responses from web services',
            'Converting between YAML and JSON for configuration files',
            'Decoding URL parameters from analytics or tracking links',
            'Encoding and decoding Base64 data for API authentication'
          ],
          choosingGuidance: {
            intro: 'Data tools serve different purposes in data processing workflows. Select the right tool based on your task:',
            points: [
              'Use formatters when data is valid but unreadable or compressed',
              'Use validators when checking data structure and syntax correctness',
              'Use converters when transforming data between different formats',
              'Use parsers when extracting specific values from structured data',
              'Use encoders when preparing data for safe URL or API transmission',
              'Use decoders when interpreting encoded strings or obfuscated data'
            ]
          },
          faqs: [
            {
              question: 'Can I convert CSV to JSON online?',
              answer: 'Yes, data tools include CSV to JSON converters that parse tabular data and generate properly structured JSON arrays. This is useful for importing spreadsheet data into web applications or APIs.'
            },
            {
              question: 'What is the difference between formatting and validating JSON?',
              answer: 'Formatting makes JSON readable by adding proper indentation and line breaks. Validating checks whether JSON syntax is correct and identifies errors like missing commas, unclosed brackets, or invalid characters.'
            },
            {
              question: 'Are these tools useful for developers and analysts?',
              answer: 'Yes, data tools serve both audiences. Developers use them for API debugging, data transformation, and format conversion. Analysts use them for cleaning exported data, converting formats, and preparing datasets for analysis tools.'
            },
            {
              question: 'Can I validate data before sending it to an API?',
              answer: 'Absolutely. Use validation tools to check data structure before making API calls. This catches errors early, saving time and preventing failed requests or unexpected responses.'
            },
            {
              question: 'Do data tools support large files?',
              answer: 'Yes, browser-based data tools handle files of reasonable size efficiently. Very large files may take longer to process depending on your device capabilities, but typical API responses and datasets process instantly.'
            }
          ]
        };

      case 'code-tools':
        return {
          useCases: [
            'Formatting minified JavaScript for debugging production code',
            'Beautifying HTML to improve readability before editing templates',
            'Minifying CSS and JavaScript files for faster page load times',
            'Validating JSON configuration files for syntax errors',
            'Converting inline CSS to external stylesheets',
            'Formatting code snippets for documentation or blog posts',
            'Cleaning up code before committing to version control'
          ],
          choosingGuidance: {
            intro: 'Code tools help with different stages of development. Choose based on whether you are reading, writing, or optimizing code:',
            points: [
              'Use beautifiers when making minified or compressed code readable',
              'Use formatters when standardizing code style and indentation',
              'Use minifiers when optimizing code for production deployment',
              'Use validators when checking syntax and structure correctness',
              'Use converters when transforming code between different formats',
              'Use cleanup tools when removing comments, whitespace, or debugging code'
            ]
          },
          faqs: [
            {
              question: 'What programming languages do code tools support?',
              answer: 'Code tools support common web languages including HTML, CSS, JavaScript, JSON, and XML. Some tools also handle YAML, Markdown, and other formats frequently used in web development.'
            },
            {
              question: 'Can I format code without installing editor plugins?',
              answer: 'Yes, code tools run entirely in your browser without requiring editor setup or plugin installation. Simply paste your code, click format, and copy the results back to your editor.'
            },
            {
              question: 'Are minified files reversible with beautifiers?',
              answer: 'Beautifiers can restore proper indentation and line breaks to minified code, making it readable again. However, they cannot restore removed comments, original variable names, or whitespace-dependent logic.'
            },
            {
              question: 'Should I minify code for production?',
              answer: 'Yes, minifying removes unnecessary characters like whitespace and comments, reducing file size. Smaller files load faster, improving site performance and user experience. Always keep unminified versions for development.'
            },
            {
              question: 'Can code tools help me learn programming?',
              answer: 'Code tools help beginners understand code structure by formatting it clearly. They also catch syntax errors, making it easier to identify and fix mistakes while learning.'
            }
          ]
        };

      case 'web-tools':
        return {
          useCases: [
            'Generating robots.txt files to control search engine crawling',
            'Creating XML sitemaps for better search engine indexing',
            'Checking canonical tags to prevent duplicate content penalties',
            'Generating redirect rules for server configuration files',
            'Testing URL structures before implementing redirects',
            'Creating .htaccess rules for Apache servers',
            'Validating Open Graph tags for social sharing'
          ],
          choosingGuidance: {
            intro: 'Web tools cover different aspects of site management and configuration. Select tools based on your specific web development task:',
            points: [
              'Use generators when creating new configuration files like robots.txt or sitemaps',
              'Use validators when checking existing implementations for correctness',
              'Use testing tools when previewing how configurations will behave',
              'Use conversion tools when transforming rules between different server types',
              'Use debugging tools when troubleshooting crawling or indexing issues',
              'Use preview tools when checking how pages appear to search engines or social platforms'
            ]
          },
          faqs: [
            {
              question: 'What are web tools used for?',
              answer: 'Web tools help developers and site owners manage technical aspects of websites including search engine crawling control, sitemap generation, redirect configuration, and canonical tag management. They simplify tasks that affect SEO and site maintenance.'
            },
            {
              question: 'Do I need a web tool or an SEO tool?',
              answer: 'Web tools focus on technical site configuration like robots.txt and redirects, while SEO tools focus on content optimization like meta tags and schema markup. Many tasks benefit from both categories working together.'
            },
            {
              question: 'Can these tools help with site migrations?',
              answer: 'Yes, web tools are valuable during site migrations. Generate redirect rules to preserve SEO value, create updated sitemaps for new URL structures, and validate canonical tags to prevent duplicate content issues.'
            },
            {
              question: 'Are web tools suitable for beginners?',
              answer: 'Web tools provide simple interfaces that generate standards-compliant output automatically. While some concepts like canonical tags require basic SEO knowledge, the tools handle technical formatting so beginners can implement best practices correctly.'
            },
            {
              question: 'Will these tools work with any web server?',
              answer: 'Most web tools generate standards-compliant output that works across different servers. Some tools like redirect generators may offer server-specific syntax options for Apache, Nginx, or other platforms.'
            }
          ]
        };

      case 'utility-tools':
        return {
          useCases: [
            'Converting text between uppercase, lowercase, and title case for headlines',
            'Counting words and characters for social media post length limits',
            'Removing unwanted line breaks from copied text',
            'Eliminating duplicate lines from lists or data files',
            'Comparing two text blocks to find differences',
            'Generating random strings for passwords or unique identifiers',
            'Converting between different text encoding formats'
          ],
          choosingGuidance: {
            intro: 'Utility tools solve everyday problems that arise during digital work. Choose based on the specific issue you need to fix:',
            points: [
              'Use text converters when changing capitalization, quotes, or encoding',
              'Use counters when you need to verify length requirements or limits',
              'Use cleanup tools when removing unwanted characters, spaces, or duplicates',
              'Use comparison tools when identifying differences between text versions',
              'Use generators when creating random data, placeholders, or test content',
              'Use formatters when standardizing content structure or appearance'
            ]
          },
          faqs: [
            {
              question: 'What types of tasks do utility tools handle?',
              answer: 'Utility tools handle common everyday tasks like text case conversion, word counting, line break removal, duplicate elimination, and text comparison. They solve quick problems that arise regularly when working with digital content.'
            },
            {
              question: 'Are utility tools different from text tools?',
              answer: 'There is overlap between categories. Utility tools typically handle general-purpose tasks that apply across many contexts, while text tools focus specifically on text formatting and cleanup operations. Use whichever category contains the tool you need.'
            },
            {
              question: 'Can I use utility tools for content creation?',
              answer: 'Yes, utility tools help content creators by checking word counts against limits, converting text to appropriate cases, removing formatting issues, and preparing content for different platforms.'
            },
            {
              question: 'Do utility tools require technical knowledge?',
              answer: 'No, utility tools are designed for everyday users without technical backgrounds. They provide simple interfaces focused on accomplishing specific tasks quickly without requiring specialized knowledge.'
            },
            {
              question: 'Are these tools useful for business tasks?',
              answer: 'Absolutely. Utility tools help with business tasks like preparing text for presentations, cleaning data from exports, standardizing formatting across documents, and comparing versions of contracts or policies.'
            }
          ]
        };

      default:
        return {
          useCases: [
            'Processing content quickly without software installation',
            'Converting between different data or text formats',
            'Validating structure and syntax of formatted content',
            'Cleaning up formatting issues from copied or generated text',
            'Preparing content for web publishing or documentation',
            'Debugging data from APIs or third-party sources'
          ],
          choosingGuidance: {
            intro: 'Choose the right tool based on what you need to accomplish:',
            points: [
              'Use formatters when content is valid but difficult to read',
              'Use validators when checking correctness of structure or syntax',
              'Use converters when transforming between different formats',
              'Use generators when creating new content from scratch',
              'Use cleanup tools when removing unwanted characters or formatting'
            ]
          },
          faqs: [
            {
              question: `What are ${categoryName.toLowerCase()}?`,
              answer: `${categoryName} are browser-based utilities that help you accomplish common tasks quickly without software installation. All tools run in your browser for instant results and complete privacy.`
            },
            {
              question: `How do I use these tools?`,
              answer: `Using these tools is simple: select the tool you need, input your content or data, and get instant results. All processing happens in your browser without uploads or server delays.`
            },
            {
              question: `Are these tools free?`,
              answer: `Yes, all tools are completely free to use without registration, usage limits, or hidden fees. Simply access the tool and start using it immediately.`
            },
            {
              question: `Can I use these tools on mobile?`,
              answer: `Yes, all tools are fully responsive and work on smartphones and tablets. The interface adapts to smaller screens while maintaining full functionality.`
            }
          ]
        };
    }
  };

  const content = getCategorySpecificContent();

  return (
    <div className="prose prose-gray max-w-none">
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">About These {categoryName}</h2>
      <p className="text-gray-700 mb-4 leading-relaxed">
        {intro}
      </p>
      <p className="text-gray-700 mb-6 leading-relaxed">
        All tools in this category run entirely in your browser using JavaScript. This means your data stays on your device, processing happens instantly without server delays, and you can use tools without creating accounts or sharing information. The browser-based approach ensures maximum privacy while delivering the fastest possible results.
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mb-4 mt-10">Common Use Cases</h2>
      <p className="text-gray-700 mb-3 leading-relaxed">
        People use {categoryName.toLowerCase()} for a variety of practical scenarios:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
        {content.useCases.map((useCase, index) => (
          <li key={index} className="leading-relaxed">{useCase}</li>
        ))}
      </ul>
      <p className="text-gray-700 mb-6 leading-relaxed">
        Whether you are working on professional projects, personal tasks, or quick one-off needs, these tools provide fast solutions without requiring software installation, complex configuration, or technical expertise.
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mb-4 mt-10">How to Choose the Right Tool</h2>
      <p className="text-gray-700 mb-3 leading-relaxed">
        {content.choosingGuidance.intro}
      </p>
      <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
        {content.choosingGuidance.points.map((point, index) => (
          <li key={index} className="leading-relaxed">{point}</li>
        ))}
      </ul>
      <p className="text-gray-700 mb-6 leading-relaxed">
        Each tool focuses on a specific function, so browse the category to find the one that matches your current need. Most tools include example input to help you understand what they do and how to use them effectively.
      </p>
    </div>
  );
}

export function getCategoryFAQs(categorySlug: string, categoryName: string, toolCount: number): Array<{question: string; answer: string}> {
  const content = getCategorySpecificContentForFAQ(categorySlug, categoryName);
  return content.faqs;
}

function getCategorySpecificContentForFAQ(categorySlug: string, categoryName: string) {
  switch (categorySlug) {
    case 'text-tools':
      return {
        faqs: [
          {
            question: 'What can text tools help me clean up?',
            answer: 'Text tools handle common formatting issues like extra spaces, inconsistent line breaks, markdown syntax, wrong quote types, duplicate lines, and capitalization problems. They are useful for cleaning content copied from PDFs, emails, AI tools, and web pages.'
          },
          {
            question: 'Can I remove formatting from AI-generated text?',
            answer: 'Yes, text tools excel at cleaning AI-generated content. Many AI tools output markdown formatting or irregular spacing. Use markdown removal tools to strip formatting and spacing fixers to normalize whitespace.'
          },
          {
            question: 'Are text tools suitable for social media content?',
            answer: 'Absolutely. Text tools help prepare content for social platforms by removing unwanted formatting, generating Unicode text styles that work everywhere, and converting text to appropriate cases for headlines or usernames.'
          },
          {
            question: 'Can these tools handle large amounts of text?',
            answer: 'Yes, since processing happens in your browser, text tools can handle large files limited only by your device capabilities. Most common text documents process instantly on modern devices.'
          },
          {
            question: 'Do text tools work with non-English languages?',
            answer: 'Yes, most text tools work with any language that uses Unicode characters. Features like spacing fixes, line break removal, and duplicate detection work regardless of language.'
          }
        ]
      };

    case 'seo-tools':
      return {
        faqs: [
          {
            question: 'What are SEO tools used for?',
            answer: 'SEO tools help optimize web pages for search engines by generating properly formatted meta tags, validating content length, creating schema markup, and previewing how pages appear in search results. They ensure your content follows SEO best practices.'
          },
          {
            question: 'Can I create title tags and meta descriptions here?',
            answer: 'Yes, SEO tools include generators for creating properly formatted title tags and meta descriptions. They also validate length to ensure your tags display fully in search results without truncation.'
          },
          {
            question: 'Are these tools suitable for quick on-page SEO checks?',
            answer: 'Absolutely. SEO tools are designed for quick validation and generation tasks. Check title tag length in seconds, generate missing meta tags instantly, or preview Open Graph tags without deploying changes.'
          },
          {
            question: 'Do I need technical knowledge to use SEO tools?',
            answer: 'No technical expertise is required. SEO tools provide simple interfaces for generating and validating tags. They handle the technical formatting automatically while you focus on writing good content.'
          },
          {
            question: 'Will these tools improve my search rankings?',
            answer: 'SEO tools help you implement technical SEO best practices correctly, which is one factor in search rankings. Proper meta tags, schema markup, and optimized content structure contribute to better search visibility when combined with quality content.'
          }
        ]
      };

    case 'data-tools':
      return {
        faqs: [
          {
            question: 'Can I convert CSV to JSON online?',
            answer: 'Yes, data tools include CSV to JSON converters that parse tabular data and generate properly structured JSON arrays. This is useful for importing spreadsheet data into web applications or APIs.'
          },
          {
            question: 'What is the difference between formatting and validating JSON?',
            answer: 'Formatting makes JSON readable by adding proper indentation and line breaks. Validating checks whether JSON syntax is correct and identifies errors like missing commas, unclosed brackets, or invalid characters.'
          },
          {
            question: 'Are these tools useful for developers and analysts?',
            answer: 'Yes, data tools serve both audiences. Developers use them for API debugging, data transformation, and format conversion. Analysts use them for cleaning exported data, converting formats, and preparing datasets for analysis tools.'
          },
          {
            question: 'Can I validate data before sending it to an API?',
            answer: 'Absolutely. Use validation tools to check data structure before making API calls. This catches errors early, saving time and preventing failed requests or unexpected responses.'
          },
          {
            question: 'Do data tools support large files?',
            answer: 'Yes, browser-based data tools handle files of reasonable size efficiently. Very large files may take longer to process depending on your device capabilities, but typical API responses and datasets process instantly.'
          }
        ]
      };

    case 'code-tools':
      return {
        faqs: [
          {
            question: 'What programming languages do code tools support?',
            answer: 'Code tools support common web languages including HTML, CSS, JavaScript, JSON, and XML. Some tools also handle YAML, Markdown, and other formats frequently used in web development.'
          },
          {
            question: 'Can I format code without installing editor plugins?',
            answer: 'Yes, code tools run entirely in your browser without requiring editor setup or plugin installation. Simply paste your code, click format, and copy the results back to your editor.'
          },
          {
            question: 'Are minified files reversible with beautifiers?',
            answer: 'Beautifiers can restore proper indentation and line breaks to minified code, making it readable again. However, they cannot restore removed comments, original variable names, or whitespace-dependent logic.'
          },
          {
            question: 'Should I minify code for production?',
            answer: 'Yes, minifying removes unnecessary characters like whitespace and comments, reducing file size. Smaller files load faster, improving site performance and user experience. Always keep unminified versions for development.'
          },
          {
            question: 'Can code tools help me learn programming?',
            answer: 'Code tools help beginners understand code structure by formatting it clearly. They also catch syntax errors, making it easier to identify and fix mistakes while learning.'
          }
        ]
      };

    case 'web-tools':
      return {
        faqs: [
          {
            question: 'What are web tools used for?',
            answer: 'Web tools help developers and site owners manage technical aspects of websites including search engine crawling control, sitemap generation, redirect configuration, and canonical tag management. They simplify tasks that affect SEO and site maintenance.'
          },
          {
            question: 'Do I need a web tool or an SEO tool?',
            answer: 'Web tools focus on technical site configuration like robots.txt and redirects, while SEO tools focus on content optimization like meta tags and schema markup. Many tasks benefit from both categories working together.'
          },
          {
            question: 'Can these tools help with site migrations?',
            answer: 'Yes, web tools are valuable during site migrations. Generate redirect rules to preserve SEO value, create updated sitemaps for new URL structures, and validate canonical tags to prevent duplicate content issues.'
          },
          {
            question: 'Are web tools suitable for beginners?',
            answer: 'Web tools provide simple interfaces that generate standards-compliant output automatically. While some concepts like canonical tags require basic SEO knowledge, the tools handle technical formatting so beginners can implement best practices correctly.'
          },
          {
            question: 'Will these tools work with any web server?',
            answer: 'Web tools generate standards-compliant output that works across different servers. Some tools like redirect generators may offer server-specific syntax options for Apache, Nginx, or other platforms.'
          }
        ]
      };

    case 'utility-tools':
      return {
        faqs: [
          {
            question: 'What types of tasks do utility tools handle?',
            answer: 'Utility tools handle common everyday tasks like text case conversion, word counting, line break removal, duplicate elimination, and text comparison. They solve quick problems that arise regularly when working with digital content.'
          },
          {
            question: 'Are utility tools different from text tools?',
            answer: 'There is overlap between categories. Utility tools typically handle general-purpose tasks that apply across many contexts, while text tools focus specifically on text formatting and cleanup operations. Use whichever category contains the tool you need.'
          },
          {
            question: 'Can I use utility tools for content creation?',
            answer: 'Yes, utility tools help content creators by checking word counts against limits, converting text to appropriate cases, removing formatting issues, and preparing content for different platforms.'
          },
          {
            question: 'Do utility tools require technical knowledge?',
            answer: 'No, utility tools are designed for everyday users without technical backgrounds. They provide simple interfaces focused on accomplishing specific tasks quickly without requiring specialized knowledge.'
          },
          {
            question: 'Are these tools useful for business tasks?',
            answer: 'Absolutely. Utility tools help with business tasks like preparing text for presentations, cleaning data from exports, standardizing formatting across documents, and comparing versions of contracts or policies.'
          }
        ]
      };

    default:
      return {
        faqs: [
          {
            question: `What are ${categoryName.toLowerCase()}?`,
            answer: `${categoryName} are browser-based utilities that help you accomplish common tasks quickly without software installation. All tools run in your browser for instant results and complete privacy.`
          },
          {
            question: `How do I use these tools?`,
            answer: `Using these tools is simple: select the tool you need, input your content or data, and get instant results. All processing happens in your browser without uploads or server delays.`
          },
          {
            question: `Are these tools free?`,
            answer: `Yes, all tools are completely free to use without registration, usage limits, or hidden fees. Simply access the tool and start using it immediately.`
          },
          {
            question: `Can I use these tools on mobile?`,
            answer: `Yes, all tools are fully responsive and work on smartphones and tablets. The interface adapts to smaller screens while maintaining full functionality.`
          }
        ]
      };
  }
}
