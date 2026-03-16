import { tools, getToolUpdatedAt } from '@/data/tools';

export async function GET() {
  const baseUrl = 'https://onetoolfix.com';

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${tools.map(tool => `  <url>
    <loc>${baseUrl}/tools/${tool.slug}</loc>
    <lastmod>${getToolUpdatedAt(tool.slug)}</lastmod>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
