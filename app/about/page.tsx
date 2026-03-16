import Link from 'next/link';
import { Zap, Shield, Users, Target, Linkedin } from 'lucide-react';
import type { Metadata } from 'next';
import { SITE } from '@/lib/site-config';
import { generatePersonSchema } from '@/lib/structuredData';

export const metadata: Metadata = {
  title: `About ${SITE.name} - Fast Online Utility Tools`,
  description: `Learn about ${SITE.name}'s mission to provide fast, browser-based utility tools for text, SEO, and code. Privacy-focused tools built by ${SITE.author.name}.`,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `About ${SITE.name}`,
    description: `Fast, privacy-focused browser tools for developers and content creators. Built by ${SITE.author.name}.`,
    url: `${SITE.domain}/about`,
    type: 'website',
  },
};

export default function AboutPage() {
  const personSchema = generatePersonSchema();

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            About {SITE.name}
          </h1>
          <p className="text-xl text-gray-700 text-center mb-12 max-w-3xl mx-auto">
            Building fast, privacy-focused utility tools that anyone can use instantly without barriers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-[#F5F5F7] rounded-xl p-8">
              <div className="w-12 h-12 bg-brand-orange rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold mb-3">Fast and Efficient</h2>
              <p className="text-gray-700">
                All tools run entirely in your browser for instant processing without server delays. No waiting, no uploads, just immediate results.
              </p>
            </div>

            <div className="bg-[#F5F5F7] rounded-xl p-8">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold mb-3">Privacy First</h2>
              <p className="text-gray-700">
                Your data never leaves your device. We do not store, collect, or transmit any content you process through our tools.
              </p>
            </div>

            <div className="bg-[#F5F5F7] rounded-xl p-8">
              <div className="w-12 h-12 bg-brand-orange rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold mb-3">Free for Everyone</h2>
              <p className="text-gray-700">
                No accounts, no subscriptions, no paywalls. Essential utilities should be accessible to everyone who needs them.
              </p>
            </div>

            <div className="bg-[#F5F5F7] rounded-xl p-8">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold mb-3">Purpose Built</h2>
              <p className="text-gray-700">
                Each tool solves a specific problem well. Clean interfaces, clear functionality, and reliable results every time.
              </p>
            </div>
          </div>

          <div className="bg-[#F5F5F7] rounded-2xl p-8 md:p-10 mb-12">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                {SITE.author.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-gray-900">{SITE.author.name}</h2>
                  <span className="text-sm text-gray-500 font-medium">{SITE.author.role}, {SITE.name}</span>
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {SITE.author.bio} {SITE.name} was built with the goal of removing friction from everyday digital workflows — no logins, no limits, no data collection. Just tools that work.
                </p>
                <a
                  href={SITE.author.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="prose prose-gray max-w-none mb-12">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-4">
              {SITE.name} exists to provide fast, reliable, and privacy-focused utility tools that solve common problems for developers, content creators, SEO professionals, and anyone working with digital content. We believe essential web utilities should be freely accessible, instantly available, and respectful of user privacy.
            </p>
            <p className="text-gray-700 mb-4">
              Traditional online tools often require account creation, impose usage limits, track user activity, or introduce unnecessary complexity. {SITE.name} takes a different approach by providing straightforward tools that work immediately in your browser without barriers or surveillance. No registration forms, no credit cards, no data collection.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">How We Work</h2>
            <p className="text-gray-700 mb-4">
              Every tool on {SITE.name} runs entirely in your browser using modern web technologies. When you paste text, upload a file, or input data, all processing happens locally on your device. This approach delivers three key benefits: instant results without network latency, complete privacy since data never leaves your device, and the ability to work offline once a page loads.
            </p>
            <p className="text-gray-700 mb-4">
              We carefully design each tool to solve one specific problem exceptionally well. Rather than creating bloated multi-purpose utilities, we focus on single-purpose tools with clean interfaces and predictable behavior. This philosophy extends to our code as well. We prioritize lightweight implementations that load quickly and run efficiently on all devices.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Our Commitment</h2>
            <p className="text-gray-700 mb-4">
              {SITE.name} commits to maintaining free, open access to all tools without introducing premium tiers, feature restrictions, or usage limits. We regularly update existing tools and add new ones based on user needs and feedback. Every tool undergoes testing across browsers and devices to ensure consistent, reliable performance.
            </p>
            <p className="text-gray-700 mb-4">
              Privacy remains foundational to everything we build. We do not use analytics that track individual users, we do not sell data, and we do not serve targeted advertising. The tools exist to serve users, not to extract value from user activity. This commitment shapes our technical decisions and business model.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Looking Forward</h2>
            <p className="text-gray-700 mb-4">
              {SITE.name} continues expanding with new tools addressing common needs across text manipulation, SEO optimization, code formatting, and web development. We prioritize tool requests from our community and focus on utilities that meaningfully improve workflows for the people who use them.
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Start Using Tools Today</h2>
            <p className="mb-6 text-blue-100">
              Browse our complete collection of utilities and find the tools you need for your next project.
            </p>
            <Link
              href="/tools"
              className="inline-block px-8 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Explore All Tools
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h3 className="text-lg font-semibold mb-4 text-center">Explore More</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <Link href="/tools" className="text-blue-700 hover:text-blue-800 font-medium">
              View All Tools
            </Link>
            <Link href="/categories" className="text-blue-700 hover:text-blue-800 font-medium">
              Browse Categories
            </Link>
            <Link href="/blog" className="text-blue-700 hover:text-blue-800 font-medium">
              Read Our Blog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
