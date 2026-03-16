import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - OneToolFix',
  description: 'OneToolFix privacy policy explains how we handle data, protect user privacy, and maintain transparency in our operations.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Privacy Policy
          </h1>
          <p className="text-gray-600 mb-8">Last updated: March 8, 2026</p>

          <div className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-semibold mb-4 mt-8">Our Commitment to Privacy</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix is built on a foundation of privacy and transparency. We believe users should have complete control over their data and understand exactly how services they use handle information. This privacy policy explains our practices regarding data collection, usage, and protection.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Information We Do Not Collect</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix does not collect, store, or transmit any content you process through our tools. When you use a text formatter, image processor, code beautifier, or any other tool on our platform, all processing happens entirely in your web browser. Your data never leaves your device.
            </p>
            <p className="text-gray-700 mb-4">
              We do not require accounts, so we do not collect names, email addresses, passwords, or any personal identification information. We do not use tracking cookies, analytics services that identify individual users, or advertising networks that build user profiles.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">How Our Tools Work</h2>
            <p className="text-gray-700 mb-4">
              All tools on OneToolFix run using client-side JavaScript in your web browser. When you paste text, upload a file, or enter data into a tool, the processing occurs locally on your device using your browser capabilities. Results are generated entirely within your browser without any server communication for the actual processing.
            </p>
            <p className="text-gray-700 mb-4">
              This architecture provides several privacy benefits. Your sensitive content never traverses the internet during processing, we cannot access or view what you process, and you can use tools while offline once a page loads.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Technical Information</h2>
            <p className="text-gray-700 mb-4">
              Like most websites, our servers automatically receive certain technical information when you access OneToolFix including your IP address, browser type, operating system, and referring page. This information appears in standard server logs and helps us maintain the service, identify technical issues, and prevent abuse.
            </p>
            <p className="text-gray-700 mb-4">
              We do not use this information to identify individual users or track user behavior across sessions. Server logs are used solely for technical maintenance and security purposes.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Third-Party Services</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix minimizes reliance on third-party services. We use standard web hosting infrastructure to serve pages but do not integrate third-party analytics, advertising networks, social media widgets, or other external services that might collect user data.
            </p>
            <p className="text-gray-700 mb-4">
              Our website uses Google Fonts to load typography. This service may receive technical information about requests but does not track individual users.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Cookies and Local Storage</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix uses minimal cookies and browser storage solely for functional purposes such as remembering user preferences for tool settings. We do not use cookies for tracking, advertising, or analytics purposes.
            </p>
            <p className="text-gray-700 mb-4">
              You can disable cookies in your browser settings, though this may affect some functionality such as preference persistence.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Data Security</h2>
            <p className="text-gray-700 mb-4">
              Since we do not collect or store user content, there is no central database of user data that could be breached. Your content remains exclusively on your device during processing. We use industry-standard security practices for our web infrastructure including HTTPS encryption for all page loads.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Children's Privacy</h2>
            <p className="text-gray-700 mb-4">
              OneToolFix does not knowingly collect information from children. Our tools are designed for general audiences and do not target children specifically. Since we do not collect personal information from any users, this policy applies universally.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Changes to This Policy</h2>
            <p className="text-gray-700 mb-4">
              We may update this privacy policy to reflect changes in our practices or for legal reasons. Significant changes will be noted with an updated date at the top of this document. We encourage users to review this policy periodically.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">Contact Information</h2>
            <p className="text-gray-700 mb-4">
              If you have questions about this privacy policy or our data practices, please contact us through our contact page. We are committed to addressing privacy concerns and maintaining transparency about our operations.
            </p>
          </div>

          <div className="mt-12 p-6 bg-[#F5F5F7] rounded-xl">
            <h3 className="text-lg font-semibold mb-4 text-center">Additional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <Link href="/terms-of-service" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Terms of Service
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
