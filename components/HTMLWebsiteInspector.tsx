'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Copy,
  Code as Code2,
  CircleCheck as CheckCircle2,
  CircleAlert as AlertCircle,
  Sparkles,
  FileCode,
  Link as LinkIcon,
  Image as ImageIcon,
  Heading,
  Tag
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AnalysisResult {
  title: string | null;
  metaDescription: string | null;
  canonical: string | null;
  robotsMeta: string | null;
  openGraphTags: { property: string; content: string }[];
  twitterTags: { name: string; content: string }[];
  headings: { level: string; text: string }[];
  links: { href: string; text: string }[];
  images: { src: string; alt: string }[];
  allMetaTags: { nameOrProperty: string; content: string }[];
}

const EXAMPLE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Example Website - Free Online Tools Directory</title>
  <meta name="description" content="Discover powerful online tools for developers, content creators, and digital marketers. Format code, optimize SEO, and transform data instantly.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://example.com/tools">

  <!-- Open Graph Tags -->
  <meta property="og:title" content="Example Website - Free Online Tools">
  <meta property="og:description" content="Powerful browser-based utilities for developers and creators">
  <meta property="og:image" content="https://example.com/og-image.jpg">
  <meta property="og:url" content="https://example.com/tools">
  <meta property="og:type" content="website">

  <!-- Twitter Card Tags -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Example Website Tools">
  <meta name="twitter:description" content="Free developer tools and utilities">
  <meta name="twitter:image" content="https://example.com/twitter-image.jpg">
</head>
<body>
  <header>
    <h1>Free Online Developer Tools</h1>
  </header>

  <main>
    <section>
      <h2>Code Formatting Tools</h2>
      <p>Format and beautify your code instantly.</p>
      <a href="https://example.com/tools/json-formatter">JSON Formatter</a>
      <a href="https://example.com/tools/html-formatter">HTML Formatter</a>
    </section>

    <section>
      <h2>SEO Tools</h2>
      <p>Optimize your content for search engines.</p>
      <a href="https://example.com/tools/meta-tag-generator">Meta Tag Generator</a>
      <img src="https://example.com/seo-icon.png" alt="SEO Tools Icon">
    </section>

    <section>
      <h3>Text Tools</h3>
      <a href="/tools/text-formatter">Text Formatter</a>
      <img src="/images/text-icon.png" alt="Text formatting tools">
    </section>
  </main>

  <footer>
    <p>© 2024 Example Website</p>
    <a href="https://example.com/about">About Us</a>
    <a href="https://example.com/contact">Contact</a>
  </footer>
</body>
</html>`;

export default function HTMLWebsiteInspector() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');
  const [copiedSection, setCopiedSection] = useState('');

  const parseHtml = (htmlString: string): Document => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    return doc;
  };

  const extractMetaTags = (doc: Document): { nameOrProperty: string; content: string }[] => {
    const metaTags: { nameOrProperty: string; content: string }[] = [];
    const metas = doc.querySelectorAll('meta');

    metas.forEach(meta => {
      const name = meta.getAttribute('name');
      const property = meta.getAttribute('property');
      const content = meta.getAttribute('content');

      if ((name || property) && content) {
        metaTags.push({
          nameOrProperty: name || property || '',
          content
        });
      }
    });

    return metaTags;
  };

  const extractCanonical = (doc: Document): string | null => {
    const canonical = doc.querySelector('link[rel="canonical"]');
    return canonical ? canonical.getAttribute('href') : null;
  };

  const extractHeadings = (doc: Document): { level: string; text: string }[] => {
    const headings: { level: string; text: string }[] = [];
    const headingElements = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');

    headingElements.forEach(heading => {
      headings.push({
        level: heading.tagName,
        text: heading.textContent?.trim() || ''
      });
    });

    return headings;
  };

  const extractLinks = (doc: Document): { href: string; text: string }[] => {
    const links: { href: string; text: string }[] = [];
    const linkElements = doc.querySelectorAll('a[href]');

    linkElements.forEach(link => {
      const href = link.getAttribute('href');
      if (href) {
        links.push({
          href,
          text: link.textContent?.trim() || ''
        });
      }
    });

    return links;
  };

  const extractImages = (doc: Document): { src: string; alt: string }[] => {
    const images: { src: string; alt: string }[] = [];
    const imgElements = doc.querySelectorAll('img');

    imgElements.forEach(img => {
      const src = img.getAttribute('src');
      if (src) {
        images.push({
          src,
          alt: img.getAttribute('alt') || ''
        });
      }
    });

    return images;
  };

  const handleAnalyze = () => {
    if (!input.trim()) {
      setError('Paste HTML to analyze.');
      setResult(null);
      return;
    }

    try {
      const doc = parseHtml(input);

      const title = doc.querySelector('title')?.textContent || null;
      const metaDescription = doc.querySelector('meta[name="description"]')?.getAttribute('content') || null;
      const canonical = extractCanonical(doc);
      const robotsMeta = doc.querySelector('meta[name="robots"]')?.getAttribute('content') || null;

      const openGraphTags: { property: string; content: string }[] = [];
      doc.querySelectorAll('meta[property^="og:"]').forEach(meta => {
        const property = meta.getAttribute('property');
        const content = meta.getAttribute('content');
        if (property && content) {
          openGraphTags.push({ property, content });
        }
      });

      const twitterTags: { name: string; content: string }[] = [];
      doc.querySelectorAll('meta[name^="twitter:"]').forEach(meta => {
        const name = meta.getAttribute('name');
        const content = meta.getAttribute('content');
        if (name && content) {
          twitterTags.push({ name, content });
        }
      });

      const headings = extractHeadings(doc);
      const links = extractLinks(doc);
      const images = extractImages(doc);
      const allMetaTags = extractMetaTags(doc);

      setResult({
        title,
        metaDescription,
        canonical,
        robotsMeta,
        openGraphTags,
        twitterTags,
        headings,
        links,
        images,
        allMetaTags
      });
      setError('');
    } catch (e) {
      setError('Invalid or incomplete HTML.');
      setResult(null);
    }
  };

  const handleClear = () => {
    setInput('');
    setResult(null);
    setError('');
  };

  const handleLoadExample = () => {
    setInput(EXAMPLE_HTML);
    setError('');
  };

  const handleCopy = async (text: string, section: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(''), 2000);
  };

  const copyLinks = () => {
    if (result) {
      const text = result.links.map(link => `${link.href} - ${link.text}`).join('\n');
      handleCopy(text, 'links');
    }
  };

  const copyHeadings = () => {
    if (result) {
      const text = result.headings.map(h => `${h.level}: ${h.text}`).join('\n');
      handleCopy(text, 'headings');
    }
  };

  const copyMetaTags = () => {
    if (result) {
      const text = result.allMetaTags.map(m => `${m.nameOrProperty}: ${m.content}`).join('\n');
      handleCopy(text, 'meta');
    }
  };

  return (
    <div className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4">
            <FileCode className="w-8 h-8 text-brand-orange" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            HTML Website Inspector
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Paste HTML code to instantly extract meta tags, links, headers, canonical tags, and other technical website signals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">HTML Input</h2>
            </div>

            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste full HTML page source here...

Example:
<!DOCTYPE html>
<html>
<head>
  <title>Example Page</title>
  <meta name=&quot;description&quot; content=&quot;Example description&quot;>
  <link rel=&quot;canonical&quot; href=&quot;https://example.com/page&quot;>
</head>
<body>
  <h1>Example Heading</h1>
  <a href=&quot;https://example.com/about&quot;>About</a>
</body>
</html>"
              className="min-h-[400px] font-mono text-sm resize-none"
            />

            <div className="mt-3 text-xs text-gray-600">
              <span>{input.length} characters</span>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <Button onClick={handleAnalyze}>
                Analyze
              </Button>
              <Button onClick={handleLoadExample} variant="outline" size="sm">
                <Sparkles className="w-4 h-4 mr-1" />
                Example
              </Button>
              <Button onClick={handleClear} variant="outline" size="sm">
                Clear
              </Button>
            </div>

            {error && (
              <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-900">{error}</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm overflow-auto max-h-[600px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Analysis Results</h2>
            </div>

            {!result && (
              <div className="text-center py-12 text-gray-500">
                <Code2 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Paste HTML and click Analyze to inspect website structure</p>
              </div>
            )}

            {result && (
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Key Elements Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Title</span>
                      {result.title ? (
                        <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Present
                        </Badge>
                      ) : (
                        <Badge variant="destructive">Missing</Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Meta Description</span>
                      {result.metaDescription ? (
                        <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Present
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="bg-yellow-50 text-yellow-800 border-yellow-200">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Missing
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Canonical Tag</span>
                      {result.canonical ? (
                        <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Present
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="bg-yellow-50 text-yellow-800 border-yellow-200">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Missing
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Robots Meta</span>
                      {result.robotsMeta ? (
                        <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Present
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="bg-yellow-50 text-yellow-800 border-yellow-200">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Missing
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {result.title && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Page Title</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm font-medium text-gray-900">{result.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{result.title.length} characters</p>
                    </CardContent>
                  </Card>
                )}

                {result.metaDescription && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Meta Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-700">{result.metaDescription}</p>
                      <p className="text-xs text-gray-500 mt-1">{result.metaDescription.length} characters</p>
                    </CardContent>
                  </Card>
                )}

                {result.canonical && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Canonical Tag</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-blue-600 break-all">{result.canonical}</p>
                    </CardContent>
                  </Card>
                )}

                {result.robotsMeta && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Robots Meta Tag</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-700">{result.robotsMeta}</p>
                    </CardContent>
                  </Card>
                )}

                {result.openGraphTags.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Open Graph Tags ({result.openGraphTags.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {result.openGraphTags.map((tag, idx) => (
                          <div key={idx} className="border-b border-gray-100 pb-2 last:border-0">
                            <p className="text-xs font-semibold text-gray-600">{tag.property}</p>
                            <p className="text-sm text-gray-900 break-all">{tag.content}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {result.twitterTags.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Twitter Card Tags ({result.twitterTags.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {result.twitterTags.map((tag, idx) => (
                          <div key={idx} className="border-b border-gray-100 pb-2 last:border-0">
                            <p className="text-xs font-semibold text-gray-600">{tag.name}</p>
                            <p className="text-sm text-gray-900 break-all">{tag.content}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {result.headings.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Heading className="w-4 h-4" />
                          Heading Structure ({result.headings.length})
                        </CardTitle>
                        <Button
                          onClick={copyHeadings}
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                        >
                          <Copy className="w-3 h-3 mr-1" />
                          {copiedSection === 'headings' ? 'Copied!' : 'Copy'}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {result.headings.map((heading, idx) => (
                          <div key={idx} className="flex gap-3">
                            <Badge variant="outline" className="text-xs shrink-0">{heading.level}</Badge>
                            <p className="text-sm text-gray-700">{heading.text || '(empty)'}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {result.links.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base flex items-center gap-2">
                          <LinkIcon className="w-4 h-4" />
                          Links ({result.links.length})
                        </CardTitle>
                        <Button
                          onClick={copyLinks}
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                        >
                          <Copy className="w-3 h-3 mr-1" />
                          {copiedSection === 'links' ? 'Copied!' : 'Copy'}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {result.links.map((link, idx) => (
                          <div key={idx} className="border-b border-gray-100 pb-2 last:border-0">
                            <p className="text-xs text-blue-600 break-all">{link.href}</p>
                            <p className="text-sm text-gray-700">{link.text || '(no anchor text)'}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {result.images.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" />
                        Images ({result.images.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {result.images.map((img, idx) => (
                          <div key={idx} className="border-b border-gray-100 pb-2 last:border-0">
                            <p className="text-xs text-blue-600 break-all">{img.src}</p>
                            <p className="text-sm text-gray-700">Alt: {img.alt || '(no alt text)'}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {result.allMetaTags.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">All Meta Tags ({result.allMetaTags.length})</CardTitle>
                        <Button
                          onClick={copyMetaTags}
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                        >
                          <Copy className="w-3 h-3 mr-1" />
                          {copiedSection === 'meta' ? 'Copied!' : 'Copy'}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {result.allMetaTags.map((meta, idx) => (
                          <div key={idx} className="border-b border-gray-100 pb-2 last:border-0">
                            <p className="text-xs font-semibold text-gray-600">{meta.nameOrProperty}</p>
                            <p className="text-sm text-gray-700 break-all">{meta.content}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-orange" />
            <span>No login required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-brand-orange">✓</span>
            <span>Runs entirely in your browser</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-brand-orange">✓</span>
            <span>No data leaves your device</span>
          </div>
        </div>
      </div>
    </div>
  );
}
