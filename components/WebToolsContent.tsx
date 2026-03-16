'use client';

import HTMLWebsiteInspector from './HTMLWebsiteInspector';

export default function WebToolsContent() {
  return (
    <>
      <HTMLWebsiteInspector />

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Inspect Website HTML Structure Quickly
          </h2>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Inspecting HTML structure helps developers understand how web pages are built and identify technical SEO issues. Meta tags control how search engines and social platforms display page information in search results and social shares. The page title appears in browser tabs and search results, while meta descriptions provide preview text that influences click-through rates. Canonical tags prevent duplicate content penalties by specifying the preferred version of a page. Robots meta tags tell search engines whether to index a page and follow its links. Open Graph and Twitter Card tags ensure proper formatting when pages are shared on social media.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Developers analyze links and heading structures to verify navigation flows, check for broken references, audit internal linking strategies, and ensure proper content hierarchy. Heading tags create semantic structure that helps both users and search engines understand page organization. A clear heading hierarchy improves accessibility for screen readers and helps search engines determine content priority. Link analysis reveals orphaned pages, identifies excessive external links, confirms proper use of nofollow attributes, and maps site architecture. Image inspection catches missing alt text that hurts accessibility and SEO.
            </p>

            <p className="text-gray-700 leading-relaxed">
              The HTML Website Inspector helps debug pages by quickly extracting all technical signals without requiring specialized SEO tools or browser extensions. Paste production HTML to audit live pages, verify that content management systems generate correct meta tags, confirm social sharing tags appear correctly, check competitor page structures for insights, validate heading hierarchies before launch, and audit link profiles for SEO optimization. This browser-based tool parses HTML safely using the DOM parser without executing scripts, keeping your analysis private while providing instant visibility into critical technical elements that affect search visibility and user experience.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
