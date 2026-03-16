import { categories } from '@/data/categories';

const SITE_LAUNCH_DATE = '2024-09-01';
const SITE_LAST_UPDATED = '2025-03-10';
const CATEGORIES_UPDATED = '2025-01-10';

const staticPageDates: Record<string, string> = {
  '/': SITE_LAST_UPDATED,
  '/tools': SITE_LAST_UPDATED,
  '/categories': CATEGORIES_UPDATED,
  '/blog': '2025-02-20',
  '/about': SITE_LAUNCH_DATE,
  '/contact': SITE_LAUNCH_DATE,
  '/privacy-policy': SITE_LAUNCH_DATE,
  '/terms-of-service': SITE_LAUNCH_DATE,
  '/disclaimer': SITE_LAUNCH_DATE,
  '/free-online-tools-directory': '2025-01-10',
};

const categoryPageDates: Record<string, string> = {
  'text-tools': '2025-01-10',
  'data-tools': '2025-01-10',
  'code-tools': '2025-01-10',
  'seo-tools': '2025-01-10',
  'web-tools': '2025-01-10',
  'ai-text-tools': '2025-02-20',
};

export async function GET() {
  const baseUrl = 'https://onetoolfix.com';

  const STATIC_PAGES = [
    '/',
    '/tools',
    '/categories',
    '/blog',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/disclaimer',
    '/free-online-tools-directory',
  ];

  const categoryPages = categories.map(cat => `/categories/${cat.slug}`);

  const staticEntries = STATIC_PAGES.map(path => ({
    path,
    lastmod: staticPageDates[path] ?? SITE_LAUNCH_DATE,
  }));

  const categoryEntries = categoryPages.map(path => {
    const slug = path.replace('/categories/', '');
    return {
      path,
      lastmod: categoryPageDates[slug] ?? CATEGORIES_UPDATED,
    };
  });

  const allEntries = [...staticEntries, ...categoryEntries];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries.map(({ path, lastmod }) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
