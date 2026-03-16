'use client';

import UniversalTextFormatter from './UniversalTextFormatter';

export default function TextToolsContent() {
  return (
    <>
      <UniversalTextFormatter />

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Format and Transform Text Instantly
          </h2>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              The Universal Text Formatter helps writers, developers, marketers, and editors quickly manipulate text structure without manual editing. Transform case styles, reorganize lines, apply list formatting, and clean up spacing issues with one-click operations that work instantly in your browser.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Apply multiple transformations sequentially to build complex formatting workflows. The transformation history tracks every change, letting you see exactly what operations were applied. Whether you need to convert text to uppercase for headings, add bullet points to lists, remove duplicate lines from data, or normalize spacing throughout a document, this tool handles it all without external APIs or data uploads.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Perfect for content creators formatting social media posts, developers cleaning code comments, marketers preparing email campaigns, and anyone who needs quick text manipulation. All processing happens locally in your browser with complete privacy.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
