'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { primaryNav } from '@/data/navigation';
import { SITE } from '@/lib/site-config';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header className="bg-[#111111] text-white sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image
              src={SITE.logo.path}
              alt={SITE.logo.alt}
              width={SITE.logo.width}
              height={SITE.logo.height}
              priority
              className="h-9 w-auto"
            />
            <span className="text-xl font-bold">
              <span className="text-white">One</span>
              <span className="text-brand-orange">ToolFix</span>
              <span className="text-white">.com</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'text-brand-orange'
                    : 'text-white hover:text-gray-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/tools"
              className="hidden sm:block bg-brand-orange hover:bg-brand-orange-hover text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-colors"
            >
              Use Tools
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1a1a1a] border-t border-gray-800">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-3">
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium py-2 ${
                  isActive(link.href)
                    ? 'text-brand-orange'
                    : 'text-white hover:text-gray-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/tools"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-brand-orange hover:bg-brand-orange-hover text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-colors text-center mt-2"
            >
              Use Tools
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
