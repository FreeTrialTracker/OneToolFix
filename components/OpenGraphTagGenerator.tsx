'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Check } from 'lucide-react';

export default function OpenGraphTagGenerator() {
  const [copied, setCopied] = useState(false);
  const [ogData, setOgData] = useState({
    title: '',
    description: '',
    image: '',
    url: '',
    type: 'website',
    siteName: ''
  });

  const generateTags = () => {
    let tags = '';

    if (ogData.title) {
      tags += `<meta property="og:title" content="${ogData.title}" />\n`;
    }
    if (ogData.description) {
      tags += `<meta property="og:description" content="${ogData.description}" />\n`;
    }
    if (ogData.image) {
      tags += `<meta property="og:image" content="${ogData.image}" />\n`;
    }
    if (ogData.url) {
      tags += `<meta property="og:url" content="${ogData.url}" />\n`;
    }
    if (ogData.type) {
      tags += `<meta property="og:type" content="${ogData.type}" />\n`;
    }
    if (ogData.siteName) {
      tags += `<meta property="og:site_name" content="${ogData.siteName}" />\n`;
    }

    return tags.trim();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateTags());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Open Graph Information</CardTitle>
          <CardDescription>Enter details to generate Open Graph meta tags</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={ogData.title}
              onChange={(e) => setOgData({ ...ogData, title: e.target.value })}
              placeholder="Your page title"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Recommended: 60-90 characters
            </p>
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={ogData.description}
              onChange={(e) => setOgData({ ...ogData, description: e.target.value })}
              placeholder="Brief description of your page"
              className="min-h-[80px]"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Recommended: 200-300 characters
            </p>
          </div>

          <div>
            <Label htmlFor="image">Image URL *</Label>
            <Input
              id="image"
              value={ogData.image}
              onChange={(e) => setOgData({ ...ogData, image: e.target.value })}
              placeholder="https://example.com/image.jpg"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Recommended: 1200x630px (1.91:1 ratio)
            </p>
          </div>

          <div>
            <Label htmlFor="url">Page URL *</Label>
            <Input
              id="url"
              value={ogData.url}
              onChange={(e) => setOgData({ ...ogData, url: e.target.value })}
              placeholder="https://example.com/page"
            />
          </div>

          <div>
            <Label htmlFor="type">Content Type</Label>
            <Select value={ogData.type} onValueChange={(value) => setOgData({ ...ogData, type: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="website">Website</SelectItem>
                <SelectItem value="article">Article</SelectItem>
                <SelectItem value="blog">Blog</SelectItem>
                <SelectItem value="product">Product</SelectItem>
                <SelectItem value="video">Video</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="siteName">Site Name</Label>
            <Input
              id="siteName"
              value={ogData.siteName}
              onChange={(e) => setOgData({ ...ogData, siteName: e.target.value })}
              placeholder="Your Website Name"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Social Media Preview</CardTitle>
          <CardDescription>How your content will appear when shared</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden bg-white">
            {ogData.image && (
              <div className="aspect-[1.91/1] bg-slate-200 relative overflow-hidden">
                <img
                  src={ogData.image}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
            <div className="p-4 space-y-2">
              {ogData.url && (
                <p className="text-xs text-gray-500 uppercase">
                  {new URL(ogData.url).hostname}
                </p>
              )}
              {ogData.title && (
                <h3 className="font-semibold text-lg line-clamp-2">{ogData.title}</h3>
              )}
              {ogData.description && (
                <p className="text-sm text-gray-600 line-clamp-2">{ogData.description}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Generated Open Graph Tags</CardTitle>
          <CardDescription>Copy these meta tags and paste them in the &lt;head&gt; section of your HTML</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{generateTags() || '<!-- Fill in the form to generate tags -->'}</code>
            </pre>
            {generateTags() && (
              <Button
                onClick={handleCopy}
                size="sm"
                className="absolute top-2 right-2"
                variant="secondary"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            )}
          </div>

          <div className="text-sm text-muted-foreground space-y-2">
            <p><strong>Open Graph Benefits:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>Control how content appears on Facebook, LinkedIn, and other platforms</li>
              <li>Increase click-through rates with rich previews</li>
              <li>Improve brand recognition with custom images</li>
              <li>Essential for content marketing and social sharing</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
