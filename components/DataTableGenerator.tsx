'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Copy, Check, Table } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function DataTableGenerator() {
  const [input, setInput] = useState('');
  const [format, setFormat] = useState<'csv' | 'json'>('csv');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generateTable = () => {
    if (!input.trim()) {
      setError('Please enter data to convert');
      setOutput('');
      return;
    }

    try {
      let headers: string[] = [];
      let rows: string[][] = [];

      if (format === 'csv') {
        const lines = input.split('\n').filter(l => l.trim());
        if (lines.length === 0) throw new Error('No data found');

        headers = lines[0].split(',').map(h => h.trim());
        rows = lines.slice(1).map(line =>
          line.split(',').map(cell => cell.trim())
        );
      } else {
        const parsed = JSON.parse(input);
        if (!Array.isArray(parsed)) throw new Error('JSON must be an array');
        if (parsed.length === 0) throw new Error('JSON array is empty');

        headers = Object.keys(parsed[0]);
        rows = parsed.map(obj =>
          headers.map(h => String(obj[h] !== undefined ? obj[h] : ''))
        );
      }

      let html = '<table border="1" cellpadding="8" cellspacing="0">\n';
      html += '  <thead>\n    <tr>\n';
      headers.forEach(h => {
        html += `      <th>${h}</th>\n`;
      });
      html += '    </tr>\n  </thead>\n';

      html += '  <tbody>\n';
      rows.forEach(row => {
        html += '    <tr>\n';
        row.forEach(cell => {
          html += `      <td>${cell}</td>\n`;
        });
        html += '    </tr>\n';
      });
      html += '  </tbody>\n</table>';

      setOutput(html);
      setError('');
    } catch (e: any) {
      setError(`Error: ${e.message}`);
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
          <CardTitle>Data Table Generator Tool</CardTitle>
          <CardDescription>
            Convert CSV or JSON array data into HTML table markup
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="format">Input Format</Label>
            <Select value={format} onValueChange={(v: any) => setFormat(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="json">JSON Array</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="input">Data Input</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                format === 'csv'
                  ? 'name,age,city\nJohn,30,NYC\nJane,25,LA'
                  : '[{"name":"John","age":30,"city":"NYC"},{"name":"Jane","age":25,"city":"LA"}]'
              }
              className="min-h-[150px] font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={generateTable} className="flex-1">
              <Table className="w-4 h-4 mr-2" />
              Generate Table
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
            <>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <div dangerouslySetInnerHTML={{ __html: output }} />
                  </div>
                </CardContent>
              </Card>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>HTML Table Code</Label>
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
