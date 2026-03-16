'use client';

import SERPSnippetOptimizer from './SERPSnippetOptimizer';

export default function SEOToolsContent() {
  return (
    <>
      <SERPSnippetOptimizer />

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            What Is a SERP Snippet Optimizer?
          </h2>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              A SERP (Search Engine Results Page) Snippet Optimizer helps you preview and perfect how your web page appears in Google search results. When someone searches for terms related to your content, Google displays your page title, URL, and meta description as a clickable result. This tool lets you test different variations before publishing to maximize click-through rates.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Title tags are critical for SEO because they tell both users and search engines what your page is about. Google typically displays the first 50-60 characters of a title tag, which translates to approximately 600 pixels. Titles that exceed this length get truncated with an ellipsis, potentially cutting off important keywords or information. An optimal title is descriptive, includes target keywords, and stays within the recommended character limit.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Meta descriptions serve as your page's advertisement in search results. While they don't directly impact rankings, they significantly influence whether users click your result over competitors. Google typically shows 150-160 characters of the meta description. Compelling descriptions that accurately summarize your content, include relevant keywords, and create urgency or value can dramatically improve click-through rates.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Using a SERP preview tool before publishing helps you identify title truncation issues, test description effectiveness, and ensure your search listing looks professional and compelling. The instant feedback lets you refine your messaging until you achieve optimal length and impact, giving your pages the best chance of attracting clicks from search results.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
