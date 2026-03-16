'use client';

import AITextCleanerHero from './AITextCleanerHero';

export default function AITextToolsContent() {
  return (
    <>
      <AITextCleanerHero />

      {/* SEO Content Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            What This AI Text Cleaner Does
          </h2>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              This AI Text Cleaner helps you transform messy AI-generated content from ChatGPT, Claude, Gemini,
              and other AI assistants into clean, publication-ready text. Whether you're preparing content for
              social media posts, professional emails, blog articles, or documentation, this tool removes unwanted
              formatting artifacts while preserving the structure and emphasis you need.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              The tool intelligently removes markdown syntax, emoji decorations, hashtag clutter, source labels,
              and spacing inconsistencies that commonly appear in AI outputs. You can choose to preserve bold
              emphasis for important points while stripping away all other formatting, or convert everything to
              plain text for maximum compatibility.
            </p>

            <p className="text-gray-700 leading-relaxed">
              All processing happens instantly in your browser with complete privacy. No data is sent to external
              servers, and no account or login is required. Simply paste your AI-generated text, select your
              cleaning preferences, and get publication-ready content in seconds.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
