'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Copy, Check, Table as TableIcon } from 'lucide-react';

export default function HTMLTableGenerator() {
  const [input, setInput] = useState('Name,Email,Role\nJohn Doe,john@example.com,Developer\nJane Smith,jane@example.com,Designer\nBob Johnson,bob@example.com,Manager');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [includeHeader, setIncludeHeader] = useState(true);
  const [addBorder, setAddBorder] = useState(true);

  const generateTable = () => {
    if (!input.trim()) {
      setError('Please enter CSV data');
      setOutput('');
      return;
    }

    try {
      const lines = input.trim().split('\n');
      if (lines.length === 0) {
        setError('No data provided');
        setOutput('');
        return;
      }

      let html = '<table';
      if (addBorder) {
        html += ' border="1"';
      }
      html += '>\n';

      const startIndex = includeHeader ? 1 : 0;

      // Add header
      if (includeHeader && lines.length > 0) {
        const headerCells = lines[0].split(',').map(cell => cell.trim());
        html += '  <thead>\n    <tr>\n';
        headerCells.forEach(cell => {
          html += `      <th>${escapeHtml(cell)}</th>\n`;
        });
        html += '    </tr>\n  </thead>\n';
      }

      // Add body
      if (lines.length > startIndex) {
        html += '  <tbody>\n';
        for (let i = startIndex; i < lines.length; i++) {
          const cells = lines[i].split(',').map(cell => cell.trim());
          html += '    <tr>\n';
          cells.forEach(cell => {
            html += `      <td>${escapeHtml(cell)}</td>\n`;
          });
          html += '    </tr>\n';
        }
        html += '  </tbody>\n';
      }

      html += '</table>';

      setOutput(html);
      setError('');
    } catch (e: any) {
      setError(`Error generating table: ${e.message}`);
      setOutput('');
    }
  };

  const escapeHtml = (text: string): string => {
    const map: { [key: string]: string } = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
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
          <CardTitle>HTML Table Generator</CardTitle>
          <CardDescription>
            Convert CSV data to HTML table markup
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="input">CSV Input (comma-separated values)</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Name,Email,Role&#10;John Doe,john@example.com,Developer"
              className="min-h-[200px] font-mono text-sm"
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter your data with commas separating columns and new lines separating rows
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="header"
                checked={includeHeader}
                onCheckedChange={(checked) => setIncludeHeader(checked as boolean)}
              />
              <Label htmlFor="header" className="cursor-pointer">
                First row is header
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="border"
                checked={addBorder}
                onCheckedChange={(checked) => setAddBorder(checked as boolean)}
              />
              <Label htmlFor="border" className="cursor-pointer">
                Add border attribute
              </Label>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={generateTable} className="flex-1">
              <TableIcon className="w-4 h-4 mr-2" />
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
          )}

          {output && (
            <div>
              <Label className="mb-2 block">Table Preview</Label>
              <div className="border rounded-lg p-4 bg-white overflow-auto">
                <div dangerouslySetInnerHTML={{ __html: output }} />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
