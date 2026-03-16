'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Check } from 'lucide-react';

export default function TwitterCardGenerator() {
  const [copied, setCopied] = useState(false);
  const [twitterData, setTwitterData] = useState({
    card: 'summary_large_image',
    title: '',
    description: '',
    image: '',
    site: '',
    creator: ''
  });

  const generateTags = () => {
    let tags = '';

    if (twitterData.card) {
      tags += `<meta name="twitter:card" content="${twitterData.card}" />\n`;
    }
    if (twitterData.title) {
      tags += `<meta name="twitter:title" content="${twitterData.title}" />\n`;
    }
    if (twitterData.description) {
      tags += `<meta name="twitter:description" content="${twitterData.description}" />\n`;
    }
    if (twitterData.image) {
      tags += `<meta name="twitter:image" content="${twitterData.image}" />\n`;
    }
    if (twitterData.site) {
      tags += `<meta name="twitter:site" content="${twitterData.site}" />\n`;
    }
    if (twitterData.creator) {
      tags += `<meta name="twitter:creator" content="${twitterData.creator}" />\n`;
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
          <CardTitle>Twitter Card Information</CardTitle>
          <CardDescription>Enter details to generate Twitter Card meta tags</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="card">Card Type</Label>
            <Select
              value={twitterData.card}
              onValueChange={(value) => setTwitterData({ ...twitterData, card: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="summary">Summary</SelectItem>
                <SelectItem value="summary_large_image">Summary with Large Image</SelectItem>
                <SelectItem value="app">App</SelectItem>
                <SelectItem value="player">Player</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">
              {twitterData.card === 'summary'
                ? 'Default card with small image (144x144)'
                : twitterData.card === 'summary_large_image'
                ? 'Large image card (2:1 ratio recommended)'
                : twitterData.card === 'app'
                ? 'For mobile app promotions'
                : 'For video/audio content'}
            </p>
          </div>

          <div>
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={twitterData.title}
              onChange={(e) => setTwitterData({ ...twitterData, title: e.target.value })}
              placeholder="Your tweet title"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Maximum 70 characters
            </p>
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={twitterData.description}
              onChange={(e) => setTwitterData({ ...twitterData, description: e.target.value })}
              placeholder="Brief description for the card"
              className="min-h-[80px]"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Maximum 200 characters
            </p>
          </div>

          <div>
            <Label htmlFor="image">Image URL *</Label>
            <Input
              id="image"
              value={twitterData.image}
              onChange={(e) => setTwitterData({ ...twitterData, image: e.target.value })}
              placeholder="https://example.com/image.jpg"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {twitterData.card === 'summary'
                ? 'Minimum 144x144px (1:1 ratio)'
                : 'Minimum 300x157px, recommended 1200x628px (2:1 ratio)'}
            </p>
          </div>

          <div>
            <Label htmlFor="site">Site Username</Label>
            <Input
              id="site"
              value={twitterData.site}
              onChange={(e) => setTwitterData({ ...twitterData, site: e.target.value })}
              placeholder="@username"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Twitter username of the website (e.g., @yoursite)
            </p>
          </div>

          <div>
            <Label htmlFor="creator">Creator Username</Label>
            <Input
              id="creator"
              value={twitterData.creator}
              onChange={(e) => setTwitterData({ ...twitterData, creator: e.target.value })}
              placeholder="@creator"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Twitter username of content creator (e.g., @author)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Twitter Card Preview</CardTitle>
          <CardDescription>How your card will appear on Twitter</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden bg-white max-w-md">
            {twitterData.image && (
              <div
                className={`bg-slate-200 relative overflow-hidden ${
                  twitterData.card === 'summary' ? 'aspect-square' : 'aspect-[2/1]'
                }`}
              >
                <img
                  src={twitterData.image}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
            <div className="p-3 space-y-1">
              {twitterData.title && (
                <h3 className="font-semibold line-clamp-1">{twitterData.title}</h3>
              )}
              {twitterData.description && (
                <p className="text-sm text-gray-600 line-clamp-2">{twitterData.description}</p>
              )}
              {(twitterData.site || twitterData.creator) && (
                <p className="text-xs text-gray-500">
                  {twitterData.site}
                  {twitterData.site && twitterData.creator && ' • '}
                  {twitterData.creator}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Generated Twitter Card Tags</CardTitle>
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
            <p><strong>Twitter Card Benefits:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>Rich media attachments when your links are shared on Twitter</li>
              <li>Increased engagement and click-through rates</li>
              <li>Professional appearance in tweets</li>
              <li>Better control over how content is displayed</li>
            </ul>
            <p className="pt-2"><strong>Note:</strong> You may also want to include Open Graph tags for compatibility with other platforms.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
