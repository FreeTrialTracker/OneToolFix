import Link from 'next/link';
import Image from 'next/image';
import { footerSections } from '@/data/navigation';
import { SITE } from '@/lib/site-config';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-16 pb-8 mt-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src={SITE.logo.path}
                alt={SITE.logo.alt}
                width={SITE.logo.width}
                height={SITE.logo.height}
                className="h-9 w-auto"
              />
              <span className="text-xl font-bold">
                <span className="text-white">One</span>
                <span className="text-orange-500">ToolFix</span>
                <span className="text-white">.com</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {SITE.shortDescription}
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.heading}>
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-white">
                {section.heading}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-sm text-gray-400">
            {SITE.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
