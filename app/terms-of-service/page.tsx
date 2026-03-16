import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - OneToolFix',
  description: 'Terms of service for using OneToolFix online utility tools. Acceptable use policy and service conditions.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsOfServicePage() {
  return (
    <div>
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Terms of Service
          </h1>
          <p className="text-gray-600 mb-8">Last updated: March 8, 2026</p>

          <div className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-semibold mb-4 mt-8">Agreement to Terms</h2>
            <p className="text-gray-700 mb-4">
              By accessing and using OneToolFix, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any part of these terms, you should not use our services.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Service Description</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix provides browser-based utility tools for text manipulation, SEO optimization, image processing, code formatting, and other common tasks. All tools run client-side in your web browser without requiring user accounts or file uploads to our servers.
            </p>
            <p className="text-gray-700 mb-4">
              We strive to maintain service availability but do not guarantee uninterrupted access. Tools may be temporarily unavailable due to maintenance, updates, or technical issues beyond our control.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Acceptable Use</h2>
            <p className="text-gray-700 mb-4">
              You agree to use OneToolFix tools for lawful purposes only. You may not use our services to process content that violates applicable laws, infringes intellectual property rights, contains malicious code, or attempts to harm our infrastructure or other users.
            </p>
            <p className="text-gray-700 mb-4">
              While our tools process data locally in your browser, you remain solely responsible for the content you process and any actions taken based on tool outputs. We do not review or control what content users process through our tools.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Intellectual Property</h2>
            <p className="text-gray-700 mb-4">
              The OneToolFix website, tools, design, code, and content are protected by copyright and other intellectual property laws. We grant you permission to use our tools for personal and commercial purposes, but you may not copy, modify, distribute, or create derivative works of our platform without permission.
            </p>
            <p className="text-gray-700 mb-4">
              You retain all rights to content you process through our tools. We do not claim any ownership or rights to your content since it never leaves your device during processing.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Free Service</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix currently provides all tools free of charge without user accounts or usage limits. We reserve the right to modify our service model, introduce premium features, or implement usage limits in the future, though we commit to maintaining free access to core functionality.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Tool Accuracy and Results</h2>
            <p className="text-gray-700 mb-4">
              We design tools to produce accurate, reliable results but cannot guarantee perfection. Tool outputs depend on various factors including input quality, browser capabilities, and the complexity of operations. You should verify important results rather than relying solely on tool outputs for critical applications.
            </p>
            <p className="text-gray-700 mb-4">
              Different tools may have limitations based on technical constraints, browser capabilities, or file sizes. We document known limitations where applicable but cannot anticipate every edge case or unusual input.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Disclaimer of Warranties</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix is provided "as is" without warranties of any kind, either express or implied. We do not warrant that our tools will be error-free, secure, or continuously available. We disclaim all warranties including merchantability, fitness for a particular purpose, and non-infringement.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              To the maximum extent permitted by law, OneToolFix and its operators shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. This includes damages for lost profits, lost data, business interruption, or other intangible losses.
            </p>
            <p className="text-gray-700 mb-4">
              In no event shall our total liability exceed the amount you paid to use our services, which is currently zero since we provide free tools.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Third-Party Links</h2>
            <p className="text-gray-700 mb-4">
              Our website may contain links to third-party websites or services that we do not control or endorse. We are not responsible for the content, privacy policies, or practices of third-party sites. Accessing external links is at your own risk.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Modifications to Terms</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to modify these Terms of Service at any time. Changes take effect immediately upon posting to this page with an updated date. Your continued use of OneToolFix after changes constitutes acceptance of modified terms.
            </p>
            <p className="text-gray-700 mb-4">
              We encourage users to review these terms periodically to stay informed about our policies and conditions.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Termination</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to restrict or terminate access to OneToolFix for users who violate these terms or engage in abusive behavior. Since we do not require accounts, this typically means blocking IP addresses that generate excessive requests or attempt to harm our infrastructure.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Governing Law</h2>
            <p className="text-gray-700 mb-4">
              These Terms of Service are governed by applicable laws without regard to conflict of law provisions. Any disputes arising from these terms or your use of OneToolFix shall be resolved through appropriate legal channels.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Contact</h2>
            <p className="text-gray-700 mb-4">
              If you have questions about these Terms of Service, please contact us through our contact page. We are happy to clarify our policies and address concerns.
            </p>
          </div>

          <div className="mt-12 p-6 bg-[#F5F5F7] rounded-xl">
            <h3 className="text-lg font-semibold mb-4 text-center">Additional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <Link href="/privacy-policy" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Privacy Policy
              </Link>
              <Link href="/disclaimer" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Disclaimer
              </Link>
              <Link href="/contact" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
