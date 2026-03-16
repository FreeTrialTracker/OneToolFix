'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Copy, Check, Eraser } from 'lucide-react';

export default function CSVCleaner() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState({ removed: 0, cleaned: 0 });

  const cleanCSV = () => {
    if (!input.trim()) {
      setOutput('');
      return;
    }

    const lines = input.split('\n');
    let removedCount = 0;
    const cleaned = lines
      .map(line => line.trim())
      .filter(line => {
        if (!line || line.split(',').every(col => !col.trim())) {
          removedCount++;
          return false;
        }
        return true;
      })
      .map(line => {
        return line.split(',').map(col => col.trim()).join(',');
      })
      .join('\n');

    setOutput(cleaned);
    setStats({ removed: removedCount, cleaned: lines.length - removedCount });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setStats({ removed: 0, cleaned: 0 });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>CSV Cleaner Tool</CardTitle>
          <CardDescription>
            Remove empty rows, trim whitespace, and normalize CSV data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="input">CSV Input</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="name , age , city&#10;&#10;John , 30 , New York&#10; , , &#10;Jane , 25 , Boston"
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={cleanCSV} className="flex-1">
              <Eraser className="w-4 h-4 mr-2" />
              Clean CSV
            </Button>
            <Button onClick={handleClear} variant="outline">
              Clear
            </Button>
          </div>

          {output && (
            <>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-blue-600 font-semibold">Cleaned Rows:</span> {stats.cleaned}
                    </div>
                    <div>
                      <span className="text-red-600 font-semibold">Removed:</span> {stats.removed}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Cleaned CSV</Label>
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
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
