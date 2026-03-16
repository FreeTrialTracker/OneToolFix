'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy, Check, Wand as Wand2 } from 'lucide-react';

export default function JSONBeautifier() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [indentSize, setIndentSize] = useState(2);

  const beautifyJSON = () => {
    if (!input.trim()) {
      setError('Please enter JSON to beautify');
      setOutput('');
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const beautified = JSON.stringify(parsed, null, indentSize);
      setOutput(beautified);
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
          <CardTitle>JSON Beautifier Tool</CardTitle>
          <CardDescription>
            Format and beautify JSON with custom indentation for improved readability
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="indent">Indent Size</Label>
            <Input
              id="indent"
              type="number"
              min="1"
              max="8"
              value={indentSize}
              onChange={(e) => setIndentSize(parseInt(e.target.value) || 2)}
              className="w-32"
            />
          </div>

          <div>
            <Label htmlFor="input">Input JSON</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='{"name":"John","age":30,"city":"New York"}'
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={beautifyJSON} className="flex-1">
              <Wand2 className="w-4 h-4 mr-2" />
              Beautify JSON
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
                <Label>Beautified JSON</Label>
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
