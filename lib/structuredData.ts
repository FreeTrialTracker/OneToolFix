import { SITE, buildUrl, buildToolUrl, buildCategoryUrl, buildBlogUrl, buildTagUrl } from './site-config';

export interface FAQ {
  question: string;
  answer: string;
}

export interface Category {
  name: string;
  slug: string;
}

export function generateWebApplicationSchema(
  name: string,
  slug: string,
  description: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": name,
    "description": description,
    "url": buildToolUrl(slug),
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Any",
    "browserRequirements": "Requires JavaScript. Works in modern browsers.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "creator": {
      "@type": "Organization",
      "name": SITE.name,
      "url": SITE.domain
    }
  };
}

export function generateWebPageSchema(
  name: string,
  slug: string,
  description: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": name,
    "description": description,
    "url": buildToolUrl(slug),
    "isPartOf": {
      "@type": "WebSite",
      "name": SITE.name,
      "url": SITE.domain
    }
  };
}

export function generateFAQSchema(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function generateBreadcrumbSchema(
  toolName: string,
  toolSlug: string,
  category?: Category
) {
  const items = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": SITE.domain
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Tools",
      "item": buildUrl('/tools')
    }
  ];

  if (category) {
    items.push({
      "@type": "ListItem",
      "position": 3,
      "name": category.name,
      "item": buildCategoryUrl(category.slug)
    });
    items.push({
      "@type": "ListItem",
      "position": 4,
      "name": toolName,
      "item": buildUrl(`/tools/${toolSlug}`)
    });
  } else {
    items.push({
      "@type": "ListItem",
      "position": 3,
      "name": toolName,
      "item": buildUrl(`/tools/${toolSlug}`)
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items
  };
}

export function generateCollectionPageSchema(
  name: string,
  description: string,
  slug: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": name,
    "description": description,
    "url": buildCategoryUrl(slug)
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SITE.name,
    "url": SITE.domain,
    "logo": SITE.logo.url,
    "description": SITE.shortDescription
  };
}

export function generateItemListSchema(
  name: string,
  description: string,
  url: string,
  items: { name: string; url: string; description?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "description": description,
    "url": url,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "url": item.url,
      ...(item.description ? { "description": item.description } : {})
    }))
  };
}

export function generateCollectionPageWithItemListSchema(
  name: string,
  description: string,
  slug: string,
  items: { name: string; url: string; description?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": name,
    "description": description,
    "url": buildCategoryUrl(slug),
    "mainEntity": {
      "@type": "ItemList",
      "name": name,
      "numberOfItems": items.length,
      "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "url": item.url,
        ...(item.description ? { "description": item.description } : {})
      }))
    }
  };
}

export function generateTagPageSchema(
  name: string,
  description: string,
  slug: string,
  items: { name: string; url: string; description?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": name,
    "description": description,
    "url": buildTagUrl(slug),
    "mainEntity": {
      "@type": "ItemList",
      "name": name,
      "numberOfItems": items.length,
      "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "url": item.url,
        ...(item.description ? { "description": item.description } : {})
      }))
    }
  };
}

export function generateArticleSchema(
  title: string,
  description: string,
  slug: string,
  publishedAt: string,
  modifiedAt?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "url": buildBlogUrl(slug),
    "datePublished": publishedAt,
    "dateModified": modifiedAt || publishedAt,
    "author": {
      "@type": "Person",
      "name": SITE.author.name,
      "url": SITE.author.url,
      "sameAs": [SITE.author.url]
    },
    "publisher": {
      "@type": "Organization",
      "name": SITE.name,
      "url": SITE.domain,
      "logo": {
        "@type": "ImageObject",
        "url": SITE.logo.url
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": buildBlogUrl(slug)
    },
    "image": SITE.ogImage.url
  };
}

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": SITE.author.name,
    "url": buildUrl('/about'),
    "jobTitle": SITE.author.role,
    "worksFor": {
      "@type": "Organization",
      "name": SITE.name,
      "url": SITE.domain
    },
    "sameAs": [SITE.author.url]
  };
}

export function generateOrganizationWithSiteSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": SITE.name,
      "url": SITE.domain,
      "logo": SITE.logo.url,
      "description": SITE.shortDescription,
      "sameAs": Object.values(SITE.social).filter(Boolean)
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": SITE.name,
      "url": SITE.domain,
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${SITE.domain}/tools?q={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    }
  ];
}
