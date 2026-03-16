'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Search } from 'lucide-react';

export default function JSONPathFinder() {
  const [json, setJson] = useState('');
  const [path, setPath] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState('');

  const findPath = () => {
    if (!json.trim()) {
      setError('Please enter JSON data');
      setResult('');
      return;
    }

    if (!path.trim()) {
      setError('Please enter a JSON path');
      setResult('');
      return;
    }

    try {
      const parsed = JSON.parse(json);
      const pathParts = path.split('.').filter(p => p);
      let current = parsed;

      for (const part of pathParts) {
        const arrayMatch = part.match(/^(.+)\[(\d+)\]$/);

        if (arrayMatch) {
          const [, key, index] = arrayMatch;
          current = current[key];
          if (!Array.isArray(current)) {
            throw new Error(`${key} is not an array`);
          }
          current = current[parseInt(index)];
        } else {
          if (typeof current !== 'object' || current === null) {
            throw new Error(`Cannot access property ${part} of ${typeof current}`);
          }
          current = current[part];
        }

        if (current === undefined) {
          throw new Error(`Path not found: ${path}`);
        }
      }

      setResult(JSON.stringify(current, null, 2));
      setError('');
    } catch (e: any) {
      setError(`Error: ${e.message}`);
      setResult('');
    }
  };

  const handleClear = () => {
    setJson('');
    setPath('');
    setResult('');
    setError('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>JSON Path Finder Tool</CardTitle>
          <CardDescription>
            Extract values from JSON using dot notation paths (e.g., user.address.city or items[0].name)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="json">JSON Input</Label>
            <Textarea
              id="json"
              value={json}
              onChange={(e) => setJson(e.target.value)}
              placeholder='{"user":{"name":"John","address":{"city":"NYC"}}}'
              className="min-h-[150px] font-mono text-sm"
            />
          </div>

          <div>
            <Label htmlFor="path">JSON Path</Label>
            <Input
              id="path"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              placeholder="user.address.city"
              className="font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Examples: user.name, data[0].id, items[1].title
            </p>
          </div>

          <div className="flex gap-2">
            <Button onClick={findPath} className="flex-1">
              <Search className="w-4 h-4 mr-2" />
              Find Value
            </Button>
            <Button onClick={handleClear} variant="outline">
              Clear
            </Button>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
              {error}
            </div>
          )}

          {result && (
            <Card className="bg-green-50 border-green-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-green-800">Result</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="text-sm font-mono text-green-900 whitespace-pre-wrap break-all">
                  {result}
                </pre>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
