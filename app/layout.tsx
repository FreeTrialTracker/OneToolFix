import './globals.css';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE, SITE_TITLE, SITE_OG_DEFAULTS, SITE_TWITTER_DEFAULTS } from '@/lib/site-config';
import { generateOrganizationWithSiteSchema } from '@/lib/structuredData';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: SITE_TITLE.default,
    template: SITE_TITLE.template,
  },
  description: SITE.description,
  keywords: ['online tools', 'text tools', 'SEO tools', 'JSON formatter', 'code tools', 'web tools', 'data tools', 'utility tools', 'free tools', 'browser tools'],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  applicationName: SITE.name,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  openGraph: {
    title: SITE_TITLE.default,
    description: SITE.description,
    url: SITE.domain,
    ...SITE_OG_DEFAULTS,
  },
  twitter: {
    ...SITE_TWITTER_DEFAULTS,
    title: SITE_TITLE.default,
    description: SITE.description,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteSchemas = generateOrganizationWithSiteSchema();

  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content={SITE.themeColor} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchemas),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-orange-500 focus:text-white focus:rounded-lg focus:font-medium"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
