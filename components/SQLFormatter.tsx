'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Copy, Check, Wand as Wand2 } from 'lucide-react';

export default function SQLFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [indentSize, setIndentSize] = useState(2);

  const formatSQL = () => {
    if (!input.trim()) {
      setError('Please enter SQL to format');
      setOutput('');
      return;
    }

    try {
      const formatted = formatSQLQuery(input, indentSize);
      setOutput(formatted);
      setError('');
    } catch (e: any) {
      setError(`Error formatting SQL: ${e.message}`);
      setOutput('');
    }
  };

  const formatSQLQuery = (sql: string, indent: number): string => {
    const indentStr = ' '.repeat(indent);
    let formatted = sql.trim();

    // Keywords that should be on new lines
    const keywords = [
      'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER JOIN', 'LEFT JOIN',
      'RIGHT JOIN', 'FULL JOIN', 'ON', 'GROUP BY', 'HAVING',
      'ORDER BY', 'LIMIT', 'OFFSET', 'INSERT INTO', 'VALUES',
      'UPDATE', 'SET', 'DELETE FROM', 'CREATE TABLE', 'ALTER TABLE',
      'DROP TABLE', 'UNION', 'UNION ALL', 'AS', 'AND', 'OR'
    ];

    // Capitalize keywords
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      formatted = formatted.replace(regex, keyword);
    });

    // Add newlines before major keywords
    const majorKeywords = [
      'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER JOIN', 'LEFT JOIN',
      'RIGHT JOIN', 'FULL JOIN', 'GROUP BY', 'HAVING', 'ORDER BY',
      'LIMIT', 'INSERT INTO', 'UPDATE', 'DELETE FROM', 'UNION'
    ];

    majorKeywords.forEach(keyword => {
      const regex = new RegExp(`\\s+(${keyword})\\s+`, 'gi');
      formatted = formatted.replace(regex, `\n${keyword} `);
    });

    // Format WHERE conditions with AND/OR
    formatted = formatted.replace(/\s+AND\s+/gi, `\n${indentStr}AND `);
    formatted = formatted.replace(/\s+OR\s+/gi, `\n${indentStr}OR `);

    // Format JOIN conditions
    formatted = formatted.replace(/\s+ON\s+/gi, `\n${indentStr}ON `);

    // Format commas in SELECT
    formatted = formatted.replace(/,\s*/g, `,\n${indentStr}`);

    // Clean up multiple newlines
    formatted = formatted.replace(/\n{3,}/g, '\n\n');

    // Trim lines
    formatted = formatted.split('\n').map(line => line.trim()).join('\n');

    return formatted;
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

  const loadExample = () => {
    setInput('SELECT users.id, users.name, orders.order_date, orders.total FROM users INNER JOIN orders ON users.id = orders.user_id WHERE orders.total > 100 AND users.status = \'active\' ORDER BY orders.order_date DESC LIMIT 10');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>SQL Formatter</CardTitle>
          <CardDescription>
            Format and beautify SQL queries with proper indentation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="indent">Indent Size (spaces)</Label>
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
            <Label htmlFor="input">SQL Query</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="SELECT * FROM users WHERE id = 1"
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={formatSQL} className="flex-1">
              <Wand2 className="w-4 h-4 mr-2" />
              Format SQL
            </Button>
            <Button onClick={loadExample} variant="outline">
              Example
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
                <Label>Formatted SQL</Label>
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
