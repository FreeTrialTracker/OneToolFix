'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Copy, Check, Plus, Trash2 } from 'lucide-react';

interface BreadcrumbItem {
  id: string;
  name: string;
  url: string;
}

export default function BreadcrumbSchemaGenerator() {
  const [copied, setCopied] = useState(false);
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([
    { id: '1', name: 'Home', url: 'https://example.com' },
    { id: '2', name: '', url: '' }
  ]);

  const addBreadcrumb = () => {
    setBreadcrumbs([...breadcrumbs, { id: Date.now().toString(), name: '', url: '' }]);
  };

  const removeBreadcrumb = (id: string) => {
    if (breadcrumbs.length > 1) {
      setBreadcrumbs(breadcrumbs.filter(bc => bc.id !== id));
    }
  };

  const updateBreadcrumb = (id: string, field: 'name' | 'url', value: string) => {
    setBreadcrumbs(breadcrumbs.map(bc =>
      bc.id === id ? { ...bc, [field]: value } : bc
    ));
  };

  const generateSchema = () => {
    const validBreadcrumbs = breadcrumbs.filter(bc => bc.name && bc.url);

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: validBreadcrumbs.map((bc, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: bc.name,
        item: bc.url
      }))
    };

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
          <CardTitle>Breadcrumb Trail</CardTitle>
          <CardDescription>Add breadcrumb items in order from home to the current page</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {breadcrumbs.map((bc, index) => (
            <div key={bc.id} className="space-y-3 p-4 border rounded-lg">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">
                  Level {index + 1} {index === 0 && '(Home)'}
                </h3>
                {breadcrumbs.length > 1 && index > 0 && (
                  <Button
                    onClick={() => removeBreadcrumb(bc.id)}
                    size="sm"
                    variant="ghost"
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor={`name-${bc.id}`}>Page Name</Label>
                  <Input
                    id={`name-${bc.id}`}
                    value={bc.name}
                    onChange={(e) => updateBreadcrumb(bc.id, 'name', e.target.value)}
                    placeholder={index === 0 ? 'Home' : 'Page name'}
                  />
                </div>
                <div>
                  <Label htmlFor={`url-${bc.id}`}>Page URL</Label>
                  <Input
                    id={`url-${bc.id}`}
                    value={bc.url}
                    onChange={(e) => updateBreadcrumb(bc.id, 'url', e.target.value)}
                    placeholder="https://example.com/page"
                  />
                </div>
              </div>
            </div>
          ))}
          <Button onClick={addBreadcrumb} variant="outline" className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Breadcrumb Level
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <CardDescription>How your breadcrumb trail will appear</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm flex-wrap">
            {breadcrumbs
              .filter(bc => bc.name)
              .map((bc, index, arr) => (
                <div key={bc.id} className="flex items-center gap-2">
                  <span className="text-blue-600 hover:underline cursor-pointer">
                    {bc.name}
                  </span>
                  {index < arr.length - 1 && <span className="text-muted-foreground">/</span>}
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Generated Breadcrumb Schema</CardTitle>
          <CardDescription>Copy this JSON-LD code and paste it in the &lt;head&gt; section of your HTML</CardDescription>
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
            <p><strong>Breadcrumb Schema Benefits:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>Shows site hierarchy in search results</li>
              <li>Helps users understand page location</li>
              <li>Improves navigation and user experience</li>
              <li>May appear in Google search results</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
