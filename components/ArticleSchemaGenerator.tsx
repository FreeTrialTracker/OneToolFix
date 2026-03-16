'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';

export default function ArticleSchemaGenerator() {
  const [copied, setCopied] = useState(false);
  const [articleData, setArticleData] = useState({
    headline: '',
    description: '',
    image: '',
    authorName: '',
    publisherName: '',
    publisherLogo: '',
    datePublished: new Date().toISOString().split('T')[0],
    dateModified: ''
  });

  const generateSchema = () => {
    const schema: any = {
      '@context': 'https://schema.org',
      '@type': 'Article'
    };

    if (articleData.headline) schema.headline = articleData.headline;
    if (articleData.description) schema.description = articleData.description;
    if (articleData.image) schema.image = articleData.image;

    if (articleData.authorName) {
      schema.author = {
        '@type': 'Person',
        name: articleData.authorName
      };
    }

    if (articleData.publisherName) {
      schema.publisher = {
        '@type': 'Organization',
        name: articleData.publisherName
      };

      if (articleData.publisherLogo) {
        schema.publisher.logo = {
          '@type': 'ImageObject',
          url: articleData.publisherLogo
        };
      }
    }

    if (articleData.datePublished) {
      schema.datePublished = articleData.datePublished;
      schema.dateModified = articleData.dateModified || articleData.datePublished;
    }

    return JSON.stringify(schema, null, 2);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`<script type="application/ld+json">\n${generateSchema()}\n</script>`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Article Information</CardTitle>
          <CardDescription>Enter details about your article or blog post</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="headline">Article Headline *</Label>
            <Input
              id="headline"
              value={articleData.headline}
              onChange={(e) => setArticleData({ ...articleData, headline: e.target.value })}
              placeholder="Your article title"
            />
          </div>
          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={articleData.description}
              onChange={(e) => setArticleData({ ...articleData, description: e.target.value })}
              placeholder="Brief summary of the article"
              className="min-h-[100px]"
            />
          </div>
          <div>
            <Label htmlFor="image">Featured Image URL *</Label>
            <Input
              id="image"
              value={articleData.image}
              onChange={(e) => setArticleData({ ...articleData, image: e.target.value })}
              placeholder="https://example.com/image.jpg"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Images should be at least 1200px wide for optimal display
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Author Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="authorName">Author Name *</Label>
            <Input
              id="authorName"
              value={articleData.authorName}
              onChange={(e) => setArticleData({ ...articleData, authorName: e.target.value })}
              placeholder="John Doe"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Publisher Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="publisherName">Publisher Name *</Label>
            <Input
              id="publisherName"
              value={articleData.publisherName}
              onChange={(e) => setArticleData({ ...articleData, publisherName: e.target.value })}
              placeholder="Your Company Name"
            />
          </div>
          <div>
            <Label htmlFor="publisherLogo">Publisher Logo URL *</Label>
            <Input
              id="publisherLogo"
              value={articleData.publisherLogo}
              onChange={(e) => setArticleData({ ...articleData, publisherLogo: e.target.value })}
              placeholder="https://example.com/logo.png"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Logo should be rectangular, not square
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Publishing Dates</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="datePublished">Date Published *</Label>
            <Input
              id="datePublished"
              type="date"
              value={articleData.datePublished}
              onChange={(e) => setArticleData({ ...articleData, datePublished: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="dateModified">Date Modified (Optional)</Label>
            <Input
              id="dateModified"
              type="date"
              value={articleData.dateModified}
              onChange={(e) => setArticleData({ ...articleData, dateModified: e.target.value })}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Leave empty to use published date
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Generated Article Schema</CardTitle>
          <CardDescription>Copy this JSON-LD code and paste it in the &lt;head&gt; section of your article page</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm max-h-[400px]">
              <code>{`<script type="application/ld+json">\n${generateSchema()}\n</script>`}</code>
            </pre>
            <Button
              onClick={handleCopy}
              size="sm"
              className="absolute top-2 right-2"
              variant="secondary"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
          <div className="text-sm text-muted-foreground space-y-2">
            <p><strong>Article Schema Benefits:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>Enables rich results in Google Search</li>
              <li>Shows article metadata like author and date</li>
              <li>May display featured images in search</li>
              <li>Improves content discovery and credibility</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
