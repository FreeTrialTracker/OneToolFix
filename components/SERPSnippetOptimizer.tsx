'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Copy, Search, CircleCheck as CheckCircle2, CircleAlert as AlertCircle, TriangleAlert as AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

const EXAMPLE_DATA = {
  title: 'Saudi Arabia Suspends Work Visas for 17 Countries',
  description: 'Saudi Arabia has suspended temporary work visas for nationals of 17 countries. Learn what this means for workers and employers in 2026.',
  url: 'https://example.com/saudi-work-visa-suspension'
};

export default function SERPSnippetOptimizer() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [slug, setSlug] = useState('');
  const [copied, setCopied] = useState(false);

  const generateSlug = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  useEffect(() => {
    if (title) {
      setSlug(generateSlug(title));
    } else {
      setSlug('');
    }
  }, [title]);

  const calculatePixelWidth = (text: string): number => {
    return text.length * 10;
  };

  const getTitleStatus = () => {
    const length = title.length;
    const pixels = calculatePixelWidth(title);

    if (length === 0) return { status: 'empty', color: 'gray', icon: AlertCircle };
    if (length >= 50 && length <= 60 && pixels <= 600) return { status: 'optimal', color: 'green', icon: CheckCircle2 };
    if (length < 50) return { status: 'short', color: 'yellow', icon: AlertTriangle };
    if (length > 60 || pixels > 600) return { status: 'long', color: 'red', icon: AlertCircle };
    return { status: 'optimal', color: 'green', icon: CheckCircle2 };
  };

  const getDescriptionStatus = () => {
    const length = description.length;

    if (length === 0) return { status: 'empty', color: 'gray', icon: AlertCircle };
    if (length >= 150 && length <= 160) return { status: 'optimal', color: 'green', icon: CheckCircle2 };
    if (length < 150) return { status: 'short', color: 'yellow', icon: AlertTriangle };
    if (length > 160) return { status: 'long', color: 'red', icon: AlertCircle };
    return { status: 'optimal', color: 'green', icon: CheckCircle2 };
  };

  const extractDomain = (urlString: string): string => {
    try {
      const urlObj = new URL(urlString);
      return urlObj.hostname.replace('www.', '');
    } catch {
      return urlString || 'example.com';
    }
  };

  const extractPath = (urlString: string): string => {
    try {
      const urlObj = new URL(urlString);
      return urlObj.pathname + urlObj.search;
    } catch {
      return '';
    }
  };

  const generateMetaTags = () => {
    const canonical = url || 'https://example.com';

    return `<title>${title || 'Your Page Title'}</title>
<meta name="description" content="${description || 'Your meta description'}">
<link rel="canonical" href="${canonical}">

<!-- Open Graph Tags -->
<meta property="og:title" content="${title || 'Your Page Title'}">
<meta property="og:description" content="${description || 'Your meta description'}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="website">`;
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generateMetaTags());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLoadExample = () => {
    setTitle(EXAMPLE_DATA.title);
    setDescription(EXAMPLE_DATA.description);
    setUrl(EXAMPLE_DATA.url);
  };

  const handleClear = () => {
    setTitle('');
    setDescription('');
    setUrl('');
  };

  const titleStatus = getTitleStatus();
  const descriptionStatus = getDescriptionStatus();
  const TitleIcon = titleStatus.icon;
  const DescriptionIcon = descriptionStatus.icon;

  const displayTitle = title || 'Your Page Title - Add Your Title Here';
  const displayDescription = description || 'Add a compelling meta description that summarizes your page content. This text appears in search results and helps users decide whether to click.';
  const displayUrl = url || 'https://example.com';

  return (
    <div className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4">
            <Search className="w-8 h-8 text-brand-orange" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            SERP Snippet Optimizer
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Preview how your page appears in Google search results. Check title length, meta description length, and generate SEO-ready meta tags instantly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Page Details</h2>

            <div className="space-y-4">
              <div>
                <Label htmlFor="title" className="text-sm font-medium text-gray-700 mb-2 block">
                  Page Title
                </Label>
                <Textarea
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Saudi Arabia Suspends Work Visas for 17 Countries"
                  className="min-h-[80px] resize-none"
                />
                <div className="mt-2 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <TitleIcon className={`w-4 h-4 text-${titleStatus.color}-600`} />
                    <span className={`text-${titleStatus.color}-600 font-medium`}>
                      {title.length} / 60 characters
                    </span>
                    <span className="text-gray-500">
                      (~{calculatePixelWidth(title)}px)
                    </span>
                  </div>
                  {titleStatus.status === 'optimal' && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Optimal
                    </Badge>
                  )}
                  {titleStatus.status === 'short' && (
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                      Too Short
                    </Badge>
                  )}
                  {titleStatus.status === 'long' && (
                    <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                      Too Long
                    </Badge>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="description" className="text-sm font-medium text-gray-700 mb-2 block">
                  Meta Description
                </Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Saudi Arabia has suspended temporary work visas for nationals of 17 countries. Learn what this means for workers and employers in 2026."
                  className="min-h-[100px] resize-none"
                />
                <div className="mt-2 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <DescriptionIcon className={`w-4 h-4 text-${descriptionStatus.color}-600`} />
                    <span className={`text-${descriptionStatus.color}-600 font-medium`}>
                      {description.length} / 160 characters
                    </span>
                  </div>
                  {descriptionStatus.status === 'optimal' && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Optimal
                    </Badge>
                  )}
                  {descriptionStatus.status === 'short' && (
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                      Too Short
                    </Badge>
                  )}
                  {descriptionStatus.status === 'long' && (
                    <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                      Too Long
                    </Badge>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="url" className="text-sm font-medium text-gray-700 mb-2 block">
                  Page URL
                </Label>
                <Input
                  id="url"
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com/saudi-work-visa-suspension"
                />
              </div>

              {slug && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">
                    Suggested URL Slug
                  </Label>
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <code className="text-sm text-gray-800">{slug}</code>
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button onClick={handleLoadExample} variant="outline" size="sm" className="flex-1">
                  Load Example
                </Button>
                <Button onClick={handleClear} variant="outline" size="sm" className="flex-1">
                  Clear Fields
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Google Search Preview</h2>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="space-y-1">
                  <div className="flex items-start gap-2">
                    <Search className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-blue-600 text-lg font-normal hover:underline cursor-pointer line-clamp-2 break-words">
                        {displayTitle}
                      </h3>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 pl-6">
                    {extractDomain(displayUrl)}{extractPath(displayUrl) && ' › ' + extractPath(displayUrl).substring(0, 40)}
                  </div>

                  <p className="text-sm text-gray-700 pl-6 line-clamp-2 break-words">
                    {displayDescription}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-gray-600 mb-1">Title Length</div>
                  <div className="font-semibold text-gray-900">{title.length} chars</div>
                  <div className="text-xs text-gray-500">~{calculatePixelWidth(title)}px</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-gray-600 mb-1">Description</div>
                  <div className="font-semibold text-gray-900">{description.length} chars</div>
                  <div className="text-xs text-gray-500">Recommended: 150-160</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-900">Generated Meta Tags</h2>
                <Button onClick={handleCopy} variant="outline" size="sm">
                  <Copy className="w-4 h-4 mr-1" />
                  {copied ? 'Copied!' : 'Copy Tags'}
                </Button>
              </div>

              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-xs text-gray-100 whitespace-pre-wrap break-words">
                  <code>{generateMetaTags()}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>No login required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-blue-600">✓</span>
            <span>Real-time SERP preview</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-blue-600">✓</span>
            <span>Instant meta tag generation</span>
          </div>
        </div>
      </div>
    </div>
  );
}
