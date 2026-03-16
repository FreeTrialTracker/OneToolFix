'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Copy, Check, Plus, Trash2 } from 'lucide-react';

interface SitemapSection {
  id: string;
  title: string;
  pages: { name: string; url: string }[];
}

export default function HTMLSitemapGenerator() {
  const [copied, setCopied] = useState(false);
  const [siteName, setSiteName] = useState('');
  const [sections, setSections] = useState<SitemapSection[]>([
    {
      id: '1',
      title: 'Main Pages',
      pages: [{ name: 'Home', url: '/' }]
    }
  ]);

  const addSection = () => {
    setSections([
      ...sections,
      {
        id: Date.now().toString(),
        title: '',
        pages: [{ name: '', url: '' }]
      }
    ]);
  };

  const removeSection = (id: string) => {
    if (sections.length > 1) {
      setSections(sections.filter(s => s.id !== id));
    }
  };

  const updateSectionTitle = (id: string, title: string) => {
    setSections(sections.map(s => (s.id === id ? { ...s, title } : s)));
  };

  const addPageToSection = (sectionId: string) => {
    setSections(
      sections.map(s =>
        s.id === sectionId
          ? { ...s, pages: [...s.pages, { name: '', url: '' }] }
          : s
      )
    );
  };

  const removePageFromSection = (sectionId: string, pageIndex: number) => {
    setSections(
      sections.map(s =>
        s.id === sectionId
          ? { ...s, pages: s.pages.filter((_, i) => i !== pageIndex) }
          : s
      )
    );
  };

  const updatePage = (
    sectionId: string,
    pageIndex: number,
    field: 'name' | 'url',
    value: string
  ) => {
    setSections(
      sections.map(s =>
        s.id === sectionId
          ? {
              ...s,
              pages: s.pages.map((p, i) =>
                i === pageIndex ? { ...p, [field]: value } : p
              )
            }
          : s
      )
    );
  };

  const generateHTML = () => {
    let html = '<!DOCTYPE html>\n<html lang="en">\n<head>\n';
    html += '  <meta charset="UTF-8">\n';
    html += '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n';
    html += `  <title>Sitemap${siteName ? ' - ' + siteName : ''}</title>\n`;
    html += '  <style>\n';
    html += '    body { font-family: Arial, sans-serif; max-width: 1200px; margin: 0 auto; padding: 20px; }\n';
    html += '    h1 { color: #333; border-bottom: 2px solid #0066cc; padding-bottom: 10px; }\n';
    html += '    h2 { color: #0066cc; margin-top: 30px; }\n';
    html += '    ul { list-style: none; padding: 0; }\n';
    html += '    li { margin: 10px 0; }\n';
    html += '    a { color: #0066cc; text-decoration: none; }\n';
    html += '    a:hover { text-decoration: underline; }\n';
    html += '  </style>\n';
    html += '</head>\n<body>\n';
    html += `  <h1>Sitemap${siteName ? ' - ' + siteName : ''}</h1>\n\n`;

    sections.forEach(section => {
      if (section.title) {
        html += `  <h2>${section.title}</h2>\n`;
      }
      html += '  <ul>\n';
      section.pages
        .filter(p => p.name && p.url)
        .forEach(page => {
          html += `    <li><a href="${page.url}">${page.name}</a></li>\n`;
        });
      html += '  </ul>\n\n';
    });

    html += '</body>\n</html>';
    return html;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateHTML());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Site Information</CardTitle>
        </CardHeader>
        <CardContent>
          <Label htmlFor="siteName">Site Name (Optional)</Label>
          <Input
            id="siteName"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            placeholder="My Website"
          />
        </CardContent>
      </Card>

      {sections.map((section, sIndex) => (
        <Card key={section.id}>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Section {sIndex + 1}</CardTitle>
              {sections.length > 1 && (
                <Button
                  onClick={() => removeSection(section.id)}
                  size="sm"
                  variant="ghost"
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor={`section-title-${section.id}`}>Section Title</Label>
              <Input
                id={`section-title-${section.id}`}
                value={section.title}
                onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                placeholder="Main Pages"
              />
            </div>

            <div className="space-y-3">
              <Label>Pages in this section</Label>
              {section.pages.map((page, pIndex) => (
                <div
                  key={pIndex}
                  className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 border rounded"
                >
                  <Input
                    value={page.name}
                    onChange={(e) =>
                      updatePage(section.id, pIndex, 'name', e.target.value)
                    }
                    placeholder="Page name"
                  />
                  <div className="flex gap-2">
                    <Input
                      value={page.url}
                      onChange={(e) =>
                        updatePage(section.id, pIndex, 'url', e.target.value)
                      }
                      placeholder="/page-url"
                    />
                    {section.pages.length > 1 && (
                      <Button
                        onClick={() => removePageFromSection(section.id, pIndex)}
                        size="sm"
                        variant="ghost"
                        className="text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              <Button
                onClick={() => addPageToSection(section.id)}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Page
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      <Button onClick={addSection} variant="outline" className="w-full">
        <Plus className="h-4 w-4 mr-2" />
        Add Section
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Generated HTML Sitemap</CardTitle>
          <CardDescription>
            Copy this HTML and save as sitemap.html in your website root
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm max-h-[400px]">
              <code>{generateHTML()}</code>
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
            <p><strong>HTML Sitemap Benefits:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>Helps users navigate your entire website</li>
              <li>Improves SEO by providing internal links</li>
              <li>Assists search engines in discovering pages</li>
              <li>Provides a comprehensive site overview</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
