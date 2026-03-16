'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Copy, Check, ArrowDownAZ } from 'lucide-react';

export default function JSONKeySorter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const sortKeys = (obj: any): any => {
    if (Array.isArray(obj)) {
      return obj.map(item => sortKeys(item));
    } else if (obj !== null && typeof obj === 'object') {
      return Object.keys(obj)
        .sort()
        .reduce((result: any, key) => {
          result[key] = sortKeys(obj[key]);
          return result;
        }, {});
    }
    return obj;
  };

  const sortJSON = () => {
    if (!input.trim()) {
      setError('Please enter JSON to sort');
      setOutput('');
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const sorted = sortKeys(parsed);
      const formatted = JSON.stringify(sorted, null, 2);
      setOutput(formatted);
      setError('');
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setOutput('');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>JSON Key Sorter Tool</CardTitle>
          <CardDescription>
            Sort JSON object keys alphabetically at all nesting levels
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="input">JSON Input</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='{"zebra":"value","apple":"value","banana":"value"}'
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={sortJSON} className="flex-1">
              <ArrowDownAZ className="w-4 h-4 mr-2" />
              Sort Keys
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

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Sorted JSON</Label>
                <Button onClick={handleCopy} size="sm" variant="outline">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
              <Textarea
                value={output}
                readOnly
                className="min-h-[200px] font-mono text-sm bg-slate-50"
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
