'use client';

import { useState } from 'react';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, Trash2, ListOrdered } from 'lucide-react';
import ToolSEOContent from '@/components/ToolSEOContent';
import { getToolBySlug } from '@/data/tools';

export default function LineNumberGenerator() {
  const tool = getToolBySlug('line-number-generator');
  const [input, setInput] = useState('');
  const [startNumber, setStartNumber] = useState('1');
  const [output, setOutput] = useState('');

  const addLineNumbers = () => {
    if (!input.trim()) {
      setOutput('');
      return;
    }

    const lines = input.split('\n');
    const start = parseInt(startNumber) || 1;

    const numberedLines = lines.map((line, index) => {
      return `${start + index}. ${line}`;
    });

    setOutput(numberedLines.join('\n'));
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(output);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setStartNumber('1');
  };

  if (!tool) return null;

  return (
    <div>
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <Breadcrumb
            items={[
              { label: 'Tools', href: '/tools' },
              { label: 'Text Tools', href: '/categories/text-tools' },
              { label: tool.name }
            ]}
          />

          <div className="bg-white rounded-xl border border-gray-200 shadow-md p-6 md:p-8 mt-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{tool.h1}</h1>
            <p className="text-gray-600 mb-6">{tool.intro}</p>

            <div className="flex items-center gap-2 mb-6 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-blue-900 flex-wrap">
                <span className="font-medium">Runs in your browser</span>
                <span className="text-blue-700">•</span>
                <span>No signup required</span>
                <span className="text-blue-700">•</span>
                <span>Fast copy-and-paste workflow</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Input Text
                </label>
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter text lines to number..."
                  className="min-h-[250px] font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Starting Number
                </label>
                <Input
                  type="number"
                  value={startNumber}
                  onChange={(e) => setStartNumber(e.target.value)}
                  placeholder="1"
                  className="max-w-xs"
                />
              </div>

              <div className="flex gap-3 justify-center">
                <Button onClick={addLineNumbers} size="lg" className="gap-2">
                  <ListOrdered className="w-4 h-4" />
                  Add Line Numbers
                </Button>
                <Button onClick={clearAll} variant="outline" size="lg" className="gap-2">
                  <Trash2 className="w-4 h-4" />
                  Clear
                </Button>
              </div>

              {output && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Output (Numbered Lines)
                    </label>
                    <Button onClick={copyToClipboard} variant="outline" size="sm" className="gap-2">
                      <Copy className="w-4 h-4" />
                      Copy
                    </Button>
                  </div>
                  <Textarea
                    value={output}
                    readOnly
                    className="min-h-[250px] font-mono text-sm bg-gray-50"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F5F5F7]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <ToolSEOContent toolName={tool.name} intro={tool.intro} categoryName="Text Tools" toolSlug={tool.slug} />
        </div>
      </section>
    </div>
  );
}
