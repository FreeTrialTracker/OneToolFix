import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://onetoolfix.com';

  return [
    {
      url: `${baseUrl}/sitemap-pages.xml`,
      lastModified: new Date('2025-03-10'),
    },
    {
      url: `${baseUrl}/sitemap-tools.xml`,
      lastModified: new Date('2025-03-10'),
    },
    {
      url: `${baseUrl}/sitemap-blog.xml`,
      lastModified: new Date('2025-02-20'),
    },
    {
      url: `${baseUrl}/sitemap-tags.xml`,
      lastModified: new Date('2026-03-15'),
    },
  ];
}
