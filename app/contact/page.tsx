import Link from 'next/link';
import { Mail, MessageSquare, CircleHelp as HelpCircle, Lightbulb, Linkedin, User } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact OneToolFix - Get in Touch',
  description: 'Contact OneToolFix for tool suggestions, bug reports, feedback, or general inquiries. We respond to all messages.',
};

export default function ContactPage() {
  return (
    <div>
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-700 text-center mb-12 max-w-2xl mx-auto">
            Have a question, suggestion, or feedback? We would love to hear from you.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-[#F5F5F7] rounded-xl p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-lg font-semibold mb-2">Tool Suggestions</h2>
              <p className="text-gray-700 text-sm">
                Have an idea for a new tool? Let us know what utilities would make your workflow easier.
              </p>
            </div>

            <div className="bg-[#F5F5F7] rounded-xl p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-red-400 to-red-600 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-lg font-semibold mb-2">Bug Reports</h2>
              <p className="text-gray-700 text-sm">
                Found a bug or issue with a tool? Report it so we can fix it quickly and improve the experience.
              </p>
            </div>

            <div className="bg-[#F5F5F7] rounded-xl p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-4">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-lg font-semibold mb-2">General Questions</h2>
              <p className="text-gray-700 text-sm">
                Need help using a tool or have questions about OneToolFix? Ask us anything.
              </p>
            </div>

            <div className="bg-[#F5F5F7] rounded-xl p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-lg font-semibold mb-2">Feedback</h2>
              <p className="text-gray-700 text-sm">
                Share your thoughts on how we can improve OneToolFix and better serve our users.
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-semibold mb-6 text-center">Contact Information</h2>
            <div className="max-w-md mx-auto">
              <div className="flex items-start gap-4 justify-center">
                <User className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Contact Person</h3>
                  <p className="text-gray-700 mb-2">Matthew Lin</p>
                  <a
                    href="https://www.linkedin.com/in/matthew-lin-profilepage/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700"
                  >
                    <Linkedin className="w-4 h-4 mr-1" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-semibold mb-4">What to Expect</h2>
            <p className="text-gray-700 mb-4">
              When you contact OneToolFix, you can expect a thoughtful response from our team. We read every message and take all feedback seriously. Whether you are reporting a bug, suggesting a new tool, asking for help, or sharing general feedback, we value your input and use it to improve the platform.
            </p>
            <p className="text-gray-700 mb-4">
              For bug reports, please include as much detail as possible including which tool you were using, what browser you are using, what you expected to happen, and what actually happened. Screenshots or examples of the input that caused the problem can be especially helpful in diagnosing and fixing issues quickly.
            </p>
            <p className="text-gray-700 mb-4">
              Tool suggestions should describe the problem you are trying to solve and how the proposed tool would help. While we cannot implement every suggestion, we prioritize tools that would benefit many users and fit well within the OneToolFix collection of utilities.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Before You Contact Us</h2>
            <p className="text-gray-700 mb-4">
              Many common questions are answered in our documentation and FAQ sections. Check these resources first for faster answers to questions about tool usage, privacy, browser compatibility, and general platform information.
            </p>
          </div>

          <div className="mt-12 p-6 bg-[#F5F5F7] rounded-xl">
            <h3 className="text-lg font-semibold mb-4 text-center">Quick Links</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <Link href="/tools" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Browse All Tools
              </Link>
              <Link href="/blog" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Read Guides and Tutorials
              </Link>
              <Link href="/about" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Learn About OneToolFix
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
