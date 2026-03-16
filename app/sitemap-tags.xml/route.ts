import { tags } from '@/data/tags';
import { getToolsByTag } from '@/lib/taxonomy';

export async function GET() {
  const baseUrl = 'https://onetoolfix.com';
  const today = new Date().toISOString().split('T')[0];

  const activeTags = tags.filter(tag => getToolsByTag(tag.slug).length > 0);

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${activeTags.map(tag => `  <url>
    <loc>${baseUrl}/tags/${tag.slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
