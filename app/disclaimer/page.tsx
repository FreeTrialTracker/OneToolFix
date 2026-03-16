import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer - OneToolFix',
  description: 'Important disclaimers about using OneToolFix tools, accuracy of results, and user responsibilities.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DisclaimerPage() {
  return (
    <div>
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Disclaimer
          </h1>
          <p className="text-gray-600 mb-8">Last updated: March 8, 2026</p>

          <div className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-semibold mb-4 mt-8">General Information</h2>
            <p className="text-gray-700 mb-4">
              The information and tools provided by OneToolFix are for general informational and utility purposes only. While we strive to provide accurate, reliable tools, we make no representations or warranties about the completeness, accuracy, reliability, or suitability of our tools for any particular purpose.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Tool Accuracy</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix tools are designed to produce accurate results based on the inputs provided and the intended functionality. However, we cannot guarantee perfect accuracy in all cases. Tool outputs depend on factors including input quality, data complexity, browser capabilities, and technical limitations.
            </p>
            <p className="text-gray-700 mb-4">
              Users should verify critical results independently rather than relying solely on tool outputs for important decisions or production use. Different inputs, edge cases, or unusual data may produce unexpected results that we cannot anticipate or test exhaustively.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">User Responsibility</h2>
            <p className="text-gray-700 mb-4">
              You are solely responsible for how you use OneToolFix tools and any decisions or actions taken based on tool outputs. We provide utilities that perform specific functions, but you must evaluate whether results are appropriate for your particular use case and requirements.
            </p>
            <p className="text-gray-700 mb-4">
              Users processing sensitive, confidential, or legally significant content should take appropriate precautions and verify results thoroughly. While our tools process data locally in your browser for privacy, you remain responsible for ensuring your use complies with applicable laws and regulations.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Technical Limitations</h2>
            <p className="text-gray-700 mb-4">
              Browser-based tools have inherent limitations including processing power, memory constraints, and browser compatibility issues. Large files, complex operations, or resource-intensive tasks may fail or produce errors depending on your device capabilities and browser version.
            </p>
            <p className="text-gray-700 mb-4">
              We test tools across common browsers and platforms but cannot guarantee perfect functionality in all environments. Users experiencing issues should try alternative browsers, update their browser version, or reduce file sizes and complexity.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">No Professional Advice</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix does not provide professional advice of any kind including legal, financial, medical, or technical consulting. Our tools are utilities that perform specific functions, not sources of professional guidance or expert recommendations.
            </p>
            <p className="text-gray-700 mb-4">
              If you need professional advice for legal compliance, business decisions, technical implementations, or other significant matters, consult qualified professionals in the relevant field rather than relying on automated tools.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Third-Party Content</h2>
            <p className="text-gray-700 mb-4">
              Our website may contain links to external sites or reference third-party services, tools, or resources. We do not control, endorse, or assume responsibility for third-party content. Links are provided for convenience only, and users access external resources at their own risk.
            </p>
            <p className="text-gray-700 mb-4">
              External sites have their own terms, policies, and practices that may differ from OneToolFix. We recommend reviewing the terms and privacy policies of any external resources before using them.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Service Availability</h2>
            <p className="text-gray-700 mb-4">
              We strive to maintain consistent service availability but do not guarantee uninterrupted access to OneToolFix. Tools may be temporarily unavailable due to maintenance, updates, server issues, or circumstances beyond our control.
            </p>
            <p className="text-gray-700 mb-4">
              We reserve the right to modify, suspend, or discontinue any tool or service at any time without notice. While we aim to maintain existing functionality, technical requirements, security concerns, or other factors may necessitate changes.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Security Considerations</h2>
            <p className="text-gray-700 mb-4">
              While our tools process data locally in your browser for privacy, users should exercise appropriate caution with sensitive content. Ensure you are using secure connections, trusted devices, and current browser versions when processing confidential information.
            </p>
            <p className="text-gray-700 mb-4">
              We implement security best practices for our website infrastructure but cannot control client-side security including browser vulnerabilities, device security, or network safety. Users remain responsible for maintaining secure environments for sensitive operations.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Liability Limitations</h2>
            <p className="text-gray-700 mb-4">
              To the fullest extent permitted by law, OneToolFix and its operators disclaim all liability for damages arising from your use of our tools. This includes direct, indirect, incidental, consequential, or special damages such as lost data, lost profits, business interruption, or other intangible losses.
            </p>
            <p className="text-gray-700 mb-4">
              Use of OneToolFix tools is at your own risk. We provide utilities as-is without warranties of any kind. This disclaimer should be read in conjunction with our Terms of Service which contain additional limitations and conditions.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Changes to Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              We may update this disclaimer to reflect changes in our services, legal requirements, or operational practices. Significant changes will be noted with an updated date at the top of this page. Continued use of OneToolFix after changes constitutes acceptance of the updated disclaimer.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Questions</h2>
            <p className="text-gray-700 mb-4">
              If you have questions about this disclaimer or need clarification about tool limitations and responsibilities, please contact us through our contact page. We are happy to address concerns and provide additional information about our tools and services.
            </p>
          </div>

          <div className="mt-12 p-6 bg-[#F5F5F7] rounded-xl">
            <h3 className="text-lg font-semibold mb-4 text-center">Additional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <Link href="/privacy-policy" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Terms of Service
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
