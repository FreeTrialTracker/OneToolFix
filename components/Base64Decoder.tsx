'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Copy, Check, Clock as Unlock } from 'lucide-react';

export default function Base64Decoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const decodeBase64 = () => {
    if (!input.trim()) {
      setError('Please enter Base64 to decode');
      setOutput('');
      return;
    }

    try {
      const decoded = atob(input.trim());
      setOutput(decoded);
      setError('');
    } catch (e: any) {
      setError('Invalid Base64 string. Please check your input.');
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
          <CardTitle>Base64 Decoder Tool</CardTitle>
          <CardDescription>
            Decode Base64 encoded strings back to plain text
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="input">Base64 Input</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="SGVsbG8gV29ybGQh"
              className="min-h-[150px] font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={decodeBase64} className="flex-1">
              <Unlock className="w-4 h-4 mr-2" />
              Decode Base64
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
                <Label>Decoded Text</Label>
                <Button onClick={handleCopy} size="sm" variant="outline">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
              <Textarea
                value={output}
                readOnly
                className="min-h-[150px] font-mono text-sm bg-slate-50"
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
