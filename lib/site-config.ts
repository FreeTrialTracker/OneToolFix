export const SITE = {
  name: 'OneToolFix',
  domain: 'https://onetoolfix.com',
  shortDomain: 'onetoolfix.com',
  tagline: 'Free Online Tools for Text, SEO, JSON, Code & Web',
  description: 'Free browser-based tools for text formatting, JSON validation, SEO optimization, code minification, and data conversion. No signup required. Process everything locally for instant results.',
  shortDescription: 'Fast online utility tools for text, SEO, image, code, and everyday fixes.',
  logo: {
    path: '/onetoolfixlogo_header_logo03.png',
    get url() { return `${SITE.domain}${SITE.logo.path}`; },
    alt: 'OneToolFix logo',
    width: 150,
    height: 36,
  },
  ogImage: {
    path: '/og-image.png',
    get url() { return `${SITE.domain}${SITE.ogImage.path}`; },
    width: 1200,
    height: 630,
    get alt() { return `${SITE.name} - ${SITE.tagline}`; },
  },
  author: {
    name: 'Matthew Lin',
    url: 'https://www.linkedin.com/in/matthew-lin-profilepage/',
    role: 'Founder',
    bio: 'Builder of fast, privacy-focused browser tools for developers and content creators.',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/matthew-lin-profilepage/',
  },
  locale: 'en_US',
  themeColor: '#111111',
  copyright: `© ${new Date().getFullYear()} OneToolFix.com`,
};

export const SITE_TITLE = {
  default: `${SITE.tagline} – ${SITE.name}`,
  template: `%s | ${SITE.name}`,
};

export const SITE_OG_DEFAULTS = {
  siteName: SITE.name,
  locale: SITE.locale,
  type: 'website' as const,
  images: [
    {
      url: SITE.ogImage.path,
      width: SITE.ogImage.width,
      height: SITE.ogImage.height,
      alt: SITE.ogImage.alt,
    },
  ],
};

export const SITE_TWITTER_DEFAULTS = {
  card: 'summary_large_image' as const,
  images: [SITE.ogImage.path],
};

export function buildUrl(path: string): string {
  return `${SITE.domain}${path}`;
}

export function buildToolUrl(slug: string): string {
  return `${SITE.domain}/tools/${slug}`;
}

export function buildCategoryUrl(slug: string): string {
  return `${SITE.domain}/categories/${slug}`;
}

export function buildBlogUrl(slug: string): string {
  return `${SITE.domain}/blog/${slug}`;
}

export function buildTagUrl(slug: string): string {
  return `${SITE.domain}/tags/${slug}`;
}
