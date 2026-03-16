'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Copy, Download, RotateCcw, Type, List } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

const EXAMPLE_TEXT = `Welcome to our text formatting tool
this is a sample text with various formatting issues
this text needs cleaning and transforming
duplicate line
duplicate line
  extra spaces    everywhere
UPPERCASE TEXT
lowercase text
here is a bullet point
here is another point
3. numbered item
4. another numbered item`;

type TransformationType =
  | 'uppercase'
  | 'lowercase'
  | 'title'
  | 'sentence'
  | 'capitalize'
  | 'invert'
  | 'sortAZ'
  | 'sortZA'
  | 'removeDuplicates'
  | 'shuffle'
  | 'addBullets'
  | 'addNumbers'
  | 'removeBullets'
  | 'removeSpaces'
  | 'trimLines'
  | 'removeEmpty'
  | 'normalizeSpacing'
  | 'joinLines'
  | 'splitLines'
  | 'reverseText'
  | 'reverseLines';

interface TransformationHistory {
  type: TransformationType;
  label: string;
  timestamp: number;
}

export default function UniversalTextFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<TransformationHistory[]>([]);
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('');

  const applyTransformation = (type: TransformationType, label: string) => {
    let result = output || input;

    switch (type) {
      case 'uppercase':
        result = result.toUpperCase();
        break;
      case 'lowercase':
        result = result.toLowerCase();
        break;
      case 'title':
        result = result.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
        break;
      case 'sentence':
        result = result.toLowerCase().replace(/(^\w|\.\s+\w)/g, char => char.toUpperCase());
        break;
      case 'capitalize':
        result = result.split('\n').map(line =>
          line.charAt(0).toUpperCase() + line.slice(1)
        ).join('\n');
        break;
      case 'invert':
        result = result.split('').map(char => {
          if (char === char.toUpperCase()) {
            return char.toLowerCase();
          }
          return char.toUpperCase();
        }).join('');
        break;
      case 'sortAZ':
        result = result.split('\n').sort((a, b) => a.localeCompare(b)).join('\n');
        break;
      case 'sortZA':
        result = result.split('\n').sort((a, b) => b.localeCompare(a)).join('\n');
        break;
      case 'removeDuplicates':
        const uniqueLines = Array.from(new Set(result.split('\n')));
        result = uniqueLines.join('\n');
        break;
      case 'shuffle':
        const lines = result.split('\n');
        for (let i = lines.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [lines[i], lines[j]] = [lines[j], lines[i]];
        }
        result = lines.join('\n');
        break;
      case 'addBullets':
        result = result.split('\n').map(line =>
          line.trim() ? `• ${line}` : line
        ).join('\n');
        break;
      case 'addNumbers':
        let counter = 1;
        result = result.split('\n').map(line =>
          line.trim() ? `${counter++}. ${line}` : line
        ).join('\n');
        break;
      case 'removeBullets':
        result = result.split('\n').map(line =>
          line.replace(/^[\s•\-\*\+◦∙⭐★☆➤➔→✓✔︎✗✘▪️▫️]+\s*/, '')
            .replace(/^\d+[\.\)]\s*/, '')
        ).join('\n');
        break;
      case 'removeSpaces':
        result = result.replace(/ {2,}/g, ' ');
        break;
      case 'trimLines':
        result = result.split('\n').map(line => line.trim()).join('\n');
        break;
      case 'removeEmpty':
        result = result.split('\n').filter(line => line.trim()).join('\n');
        break;
      case 'normalizeSpacing':
        result = result.replace(/ {2,}/g, ' ')
          .split('\n')
          .map(line => line.trim())
          .filter(line => line)
          .join('\n');
        break;
      case 'joinLines':
        result = result.split('\n').join(' ').replace(/\s+/g, ' ').trim();
        break;
      case 'splitLines':
        result = result.replace(/\.\s+/g, '.\n');
        break;
      case 'reverseText':
        result = result.split('').reverse().join('');
        break;
      case 'reverseLines':
        result = result.split('\n').reverse().join('\n');
        break;
    }

    setOutput(result);
    setHistory(prev => [...prev, { type, label, timestamp: Date.now() }]);
  };

  const applyPrefix = () => {
    if (!prefix) return;
    const result = (output || input).split('\n').map(line =>
      line.trim() ? `${prefix}${line}` : line
    ).join('\n');
    setOutput(result);
    setHistory(prev => [...prev, {
      type: 'capitalize',
      label: `Add prefix "${prefix}"`,
      timestamp: Date.now()
    }]);
  };

  const applySuffix = () => {
    if (!suffix) return;
    const result = (output || input).split('\n').map(line =>
      line.trim() ? `${line}${suffix}` : line
    ).join('\n');
    setOutput(result);
    setHistory(prev => [...prev, {
      type: 'capitalize',
      label: `Add suffix "${suffix}"`,
      timestamp: Date.now()
    }]);
  };

  const handlePasteExample = () => {
    setInput(EXAMPLE_TEXT);
    setOutput('');
    setHistory([]);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setHistory([]);
  };

  const handleReset = () => {
    setOutput('');
    setHistory([]);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output || input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([output || input], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'formatted-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const currentText = output || input;
  const wordCount = currentText.trim() ? currentText.trim().split(/\s+/).length : 0;
  const charCount = currentText.length;
  const lineCount = currentText.split('\n').length;

  return (
    <div className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4">
            <Type className="w-8 h-8 text-brand-orange" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Universal Text Formatter
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Paste text and instantly transform case, line structure, spacing, and list formatting with powerful one-click transformations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm font-semibold text-gray-900">Input Text</Label>
              <div className="flex gap-2">
                <Button onClick={handlePasteExample} variant="outline" size="sm">
                  Paste Example
                </Button>
                <Button onClick={handleClear} variant="outline" size="sm">
                  Clear
                </Button>
              </div>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full min-h-[400px] p-4 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-none"
              placeholder="Paste or type your text here..."
            />
            <div className="mt-3 flex gap-4 text-xs text-gray-500">
              <span>{input.trim().split(/\s+/).filter(w => w).length} words</span>
              <span>{input.length} characters</span>
              <span>{input.split('\n').length} lines</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm font-semibold text-gray-900">Output</Label>
              <div className="flex gap-2">
                {output && (
                  <Button onClick={handleReset} variant="outline" size="sm">
                    <RotateCcw className="w-4 h-4 mr-1" />
                    Reset
                  </Button>
                )}
                <Button onClick={handleCopy} variant="outline" size="sm" disabled={!currentText}>
                  <Copy className="w-4 h-4 mr-1" />
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
                <Button onClick={handleDownload} variant="outline" size="sm" disabled={!currentText}>
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            </div>
            <div className="w-full min-h-[400px] p-4 bg-gray-50 rounded-lg border border-gray-200 overflow-auto">
              {currentText ? (
                <div className="font-mono text-sm whitespace-pre-wrap break-words">
                  {currentText}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">Your formatted text will appear here...</p>
              )}
            </div>
            <div className="mt-3 flex gap-4 text-xs text-gray-500">
              <span>{wordCount} words</span>
              <span>{charCount} characters</span>
              <span>{lineCount} lines</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-6">
          <Tabs defaultValue="case" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6">
              <TabsTrigger value="case">Case</TabsTrigger>
              <TabsTrigger value="lines">Lines</TabsTrigger>
              <TabsTrigger value="lists">Lists</TabsTrigger>
              <TabsTrigger value="spacing">Spacing</TabsTrigger>
              <TabsTrigger value="structure">Structure</TabsTrigger>
            </TabsList>

            <TabsContent value="case" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <Button
                  onClick={() => applyTransformation('uppercase', 'UPPERCASE')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  UPPERCASE
                </Button>
                <Button
                  onClick={() => applyTransformation('lowercase', 'lowercase')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  lowercase
                </Button>
                <Button
                  onClick={() => applyTransformation('title', 'Title Case')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Title Case
                </Button>
                <Button
                  onClick={() => applyTransformation('sentence', 'Sentence case')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Sentence case
                </Button>
                <Button
                  onClick={() => applyTransformation('capitalize', 'Capitalize Lines')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Capitalize Lines
                </Button>
                <Button
                  onClick={() => applyTransformation('invert', 'Invert Case')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  iNVERT cASE
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="lines" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button
                  onClick={() => applyTransformation('sortAZ', 'Sort A-Z')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Sort A-Z
                </Button>
                <Button
                  onClick={() => applyTransformation('sortZA', 'Sort Z-A')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Sort Z-A
                </Button>
                <Button
                  onClick={() => applyTransformation('removeDuplicates', 'Remove Duplicates')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Remove Duplicates
                </Button>
                <Button
                  onClick={() => applyTransformation('shuffle', 'Shuffle Lines')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Shuffle Lines
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="lists" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Button
                  onClick={() => applyTransformation('addBullets', 'Add Bullets')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  <List className="w-4 h-4 mr-2" />
                  Add Bullet Points
                </Button>
                <Button
                  onClick={() => applyTransformation('addNumbers', 'Add Numbers')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Add Numbered List
                </Button>
                <Button
                  onClick={() => applyTransformation('removeBullets', 'Remove Bullets')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Remove Bullet Characters
                </Button>
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <Label className="text-sm font-medium">Custom Prefix/Suffix</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Input
                      value={prefix}
                      onChange={(e) => setPrefix(e.target.value)}
                      placeholder="Enter prefix..."
                      className="text-sm"
                    />
                    <Button
                      onClick={applyPrefix}
                      variant="outline"
                      size="sm"
                      className="w-full"
                      disabled={!prefix || (!input && !output)}
                    >
                      Apply Prefix
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Input
                      value={suffix}
                      onChange={(e) => setSuffix(e.target.value)}
                      placeholder="Enter suffix..."
                      className="text-sm"
                    />
                    <Button
                      onClick={applySuffix}
                      variant="outline"
                      size="sm"
                      className="w-full"
                      disabled={!suffix || (!input && !output)}
                    >
                      Apply Suffix
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="spacing" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button
                  onClick={() => applyTransformation('removeSpaces', 'Remove Extra Spaces')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Remove Extra Spaces
                </Button>
                <Button
                  onClick={() => applyTransformation('trimLines', 'Trim Lines')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Trim Lines
                </Button>
                <Button
                  onClick={() => applyTransformation('removeEmpty', 'Remove Empty Lines')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Remove Empty Lines
                </Button>
                <Button
                  onClick={() => applyTransformation('normalizeSpacing', 'Normalize All')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Normalize All
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="structure" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button
                  onClick={() => applyTransformation('joinLines', 'Join Lines')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Join Lines
                </Button>
                <Button
                  onClick={() => applyTransformation('splitLines', 'Split Lines')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Split by Sentences
                </Button>
                <Button
                  onClick={() => applyTransformation('reverseText', 'Reverse Text')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Reverse Text
                </Button>
                <Button
                  onClick={() => applyTransformation('reverseLines', 'Reverse Lines')}
                  variant="outline"
                  disabled={!input && !output}
                >
                  Reverse Line Order
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {history.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-6">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm font-semibold text-gray-900">Transformation History</Label>
              <Button onClick={() => setHistory([])} variant="outline" size="sm">
                Clear History
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {history.map((item, index) => (
                <Badge key={item.timestamp} variant="secondary" className="text-xs">
                  {index + 1}. {item.label}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Type className="w-4 h-4 text-blue-600" />
            <span>No login required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-blue-600">✓</span>
            <span>Instant in-browser processing</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-blue-600">✓</span>
            <span>All transformations client-side</span>
          </div>
        </div>
      </div>
    </div>
  );
}
