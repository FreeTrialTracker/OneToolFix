export default function ToolStructuredData({
  name,
  description,
  slug
}: {
  name: string
  description: string
  slug: string
}) {

  const url = `https://onetoolfix.com/tools/${slug}`

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": name,
      "description": description,
      "url": url,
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
        "name": "OneToolFix",
        "url": "https://onetoolfix.com"
      }
    },

    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": name,
      "description": description,
      "url": url,
      "isPartOf": {
        "@type": "WebSite",
        "name": "OneToolFix",
        "url": "https://onetoolfix.com"
      }
    },

    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://onetoolfix.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Tools",
          "item": "https://onetoolfix.com/tools"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": name,
          "item": url
        }
      ]
    }
  ]

  return (
    <>
      {schema.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  )
}
