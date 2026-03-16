'use client';

import UniversalCodeFormatter from './UniversalCodeFormatter';

export default function CodeToolsContent() {
  return (
    <>
      <UniversalCodeFormatter />

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Format, Minify, and Validate Code Instantly
          </h2>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Developers format code to maintain readability and consistency across teams. Properly formatted code with consistent indentation, spacing, and line breaks makes debugging faster, code reviews smoother, and onboarding easier. Minifying code removes unnecessary whitespace and comments to reduce file size for production deployments, improving page load times and bandwidth usage. Whether preparing code for publication, debugging a compressed file, or standardizing formatting across a project, reliable formatting and minification tools are essential.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Code validation catches syntax errors before deployment, preventing runtime failures and broken builds. JSON validation ensures API responses and configuration files parse correctly. JavaScript syntax checking identifies missing brackets, unclosed strings, and invalid expressions. HTML and CSS validation helps catch malformed tags and broken selectors that could break layouts. Regex validation confirms patterns compile correctly before using them in production search or validation logic. Early error detection saves hours of debugging time.
            </p>

            <p className="text-gray-700 leading-relaxed">
              The Universal Code Formatter streamlines common development workflows like beautifying minified code from production environments, converting Markdown documentation to HTML for static sites, escaping HTML entities for safe display in web pages, encoding and decoding URL parameters for API requests, transforming legacy HTML into clean Markdown for documentation systems, and validating data formats before processing. All operations run instantly in your browser with no server uploads, keeping your code private while providing immediate formatting, validation, and transformation capabilities across HTML, CSS, JavaScript, JSON, and Markdown.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
