'use client';

import UniversalDataConverter from './UniversalDataConverter';

export default function DataToolsContent() {
  return (
    <>
      <UniversalDataConverter />

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Convert and Validate Structured Data Instantly
          </h2>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Developers, data analysts, and automation engineers work with structured data formats daily. JSON is the standard for APIs and web services, CSV powers spreadsheets and data exports, XML dominates configuration files and legacy systems, and YAML is the preferred format for modern DevOps tools and application config. Each format has its strengths, but switching between them often requires complex tooling or custom scripts.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Converting between data formats accurately is critical for maintaining data integrity across systems. A poorly formatted JSON response can break an API integration. Invalid CSV data can corrupt database imports. Malformed XML will cause parsers to fail. This tool validates your data structure before conversion, ensuring that headers match in CSV files, brackets balance in JSON, tags close properly in XML, and indentation follows YAML syntax rules.
            </p>

            <p className="text-gray-700 leading-relaxed">
              The Universal Data Converter handles common workflows like transforming API responses into spreadsheet-friendly CSV files, converting configuration files between YAML and JSON for different deployment environments, extracting structured data from XML documents into modern JSON format, and preparing data exports for analytics tools. All processing happens instantly in your browser with no server uploads, keeping your data private while providing immediate format validation, conversion, and output formatting.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
