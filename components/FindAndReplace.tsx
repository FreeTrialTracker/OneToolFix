'use client';

import { useState } from 'react';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, Trash2, Search } from 'lucide-react';
import ToolSEOContent from '@/components/ToolSEOContent';
import { getToolBySlug } from '@/data/tools';
import { Checkbox } from '@/components/ui/checkbox';

export default function FindAndReplace() {
  const tool = getToolBySlug('find-and-replace');
  const [input, setInput] = useState('');
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [output, setOutput] = useState('');

  const performReplace = () => {
    if (!input || !findText) {
      setOutput('');
      return;
    }

    let result = input;
    if (caseSensitive) {
      result = input.split(findText).join(replaceText);
    } else {
      const regex = new RegExp(findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      result = input.replace(regex, replaceText);
    }

    setOutput(result);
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
    setFindText('');
    setReplaceText('');
    setOutput('');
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
                  placeholder="Enter your text here..."
                  className="min-h-[200px] font-mono text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Find Text
                  </label>
                  <Input
                    value={findText}
                    onChange={(e) => setFindText(e.target.value)}
                    placeholder="Text to find..."
                    className="font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Replace With
                  </label>
                  <Input
                    value={replaceText}
                    onChange={(e) => setReplaceText(e.target.value)}
                    placeholder="Replacement text..."
                    className="font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="case-sensitive"
                  checked={caseSensitive}
                  onCheckedChange={(checked) => setCaseSensitive(checked as boolean)}
                />
                <label
                  htmlFor="case-sensitive"
                  className="text-sm font-medium text-gray-700 cursor-pointer"
                >
                  Case sensitive
                </label>
              </div>

              <div className="flex gap-3 justify-center">
                <Button onClick={performReplace} size="lg" className="gap-2">
                  <Search className="w-4 h-4" />
                  Find and Replace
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
                      Output (Replaced Text)
                    </label>
                    <Button onClick={copyToClipboard} variant="outline" size="sm" className="gap-2">
                      <Copy className="w-4 h-4" />
                      Copy
                    </Button>
                  </div>
                  <Textarea
                    value={output}
                    readOnly
                    className="min-h-[200px] font-mono text-sm bg-gray-50"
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
