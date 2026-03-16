'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Copy, Check, Columns2 as Columns } from 'lucide-react';

export default function CSVColumnExtractor() {
  const [input, setInput] = useState('');
  const [headers, setHeaders] = useState<string[]>([]);
  const [selectedColumns, setSelectedColumns] = useState<Set<number>>(new Set());
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (input.trim()) {
      const firstLine = input.split('\n')[0];
      const cols = firstLine.split(',').map(h => h.trim());
      setHeaders(cols);
      setSelectedColumns(new Set(cols.map((_, i) => i)));
    } else {
      setHeaders([]);
      setSelectedColumns(new Set());
    }
  }, [input]);

  const extractColumns = () => {
    if (!input.trim() || selectedColumns.size === 0) {
      setOutput('');
      return;
    }

    const lines = input.split('\n').filter(l => l.trim());
    const result = lines.map(line => {
      const cols = line.split(',').map(c => c.trim());
      return Array.from(selectedColumns)
        .sort((a, b) => a - b)
        .map(i => cols[i] || '')
        .join(',');
    }).join('\n');

    setOutput(result);
  };

  const toggleColumn = (index: number) => {
    const newSelected = new Set(selectedColumns);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedColumns(newSelected);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setHeaders([]);
    setSelectedColumns(new Set());
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>CSV Column Extractor Tool</CardTitle>
          <CardDescription>
            Select specific columns to extract from CSV data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="input">CSV Input</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="name,age,city,country&#10;John,30,New York,USA&#10;Jane,25,Boston,USA"
              className="min-h-[150px] font-mono text-sm"
            />
          </div>

          {headers.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Select Columns to Extract</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {headers.map((header, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Checkbox
                        id={`col-${i}`}
                        checked={selectedColumns.has(i)}
                        onCheckedChange={() => toggleColumn(i)}
                      />
                      <Label htmlFor={`col-${i}`} className="cursor-pointer">
                        {header || `Column ${i + 1}`}
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex gap-2">
            <Button onClick={extractColumns} className="flex-1" disabled={selectedColumns.size === 0}>
              <Columns className="w-4 h-4 mr-2" />
              Extract Columns
            </Button>
            <Button onClick={handleClear} variant="outline">
              Clear
            </Button>
          </div>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Extracted CSV</Label>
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
