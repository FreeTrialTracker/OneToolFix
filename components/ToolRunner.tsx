'use client';

import { useState } from 'react';
import { getToolBySlug } from '@/lib/tools/toolRegistry';
import { ToolStats } from '@/lib/tools/toolTypes';
import { Button } from '@/components/ui/button';
import { Copy, Play } from 'lucide-react';

interface ToolRunnerProps {
  slug: string;
}

export default function ToolRunner({ slug }: ToolRunnerProps) {
  const tool = getToolBySlug(slug);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string | ToolStats | null>(null);
  const [copied, setCopied] = useState(false);
  const [showingExample, setShowingExample] = useState(false);

  if (!tool) {
    return null;
  }

  const handleRun = () => {
    if (!input.trim()) {
      setOutput('Please enter some input to process.');
      return;
    }
    setShowingExample(false);
    try {
      const result = tool.run(input);
      setOutput(result);
    } catch (error) {
      setOutput('An error occurred while processing your input. Please check your input and try again.');
    }
  };

  const handleTryExample = () => {
    if (tool.exampleInput) {
      setInput(tool.exampleInput);
      setShowingExample(true);
      try {
        const result = tool.run(tool.exampleInput);
        setOutput(result);
      } catch (error) {
        setOutput('An error occurred while processing the example.');
      }
    }
  };

  const handleCopy = () => {
    let textToCopy = '';

    if (typeof output === 'string') {
      textToCopy = output;
    } else if (output && output.type === 'stats' && output.copyText) {
      textToCopy = output.copyText;
    }

    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleRun();
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-md p-6 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
        {tool.name}
      </h1>
      <p className="text-gray-600 mb-6">
        {tool.description}
      </p>

      <div className="flex items-center gap-2 mb-6 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-center gap-2 text-sm text-blue-900 flex-wrap">
          <span className="font-medium">Runs in your browser</span>
          <span className="text-blue-700">•</span>
          <span>No signup required</span>
          <span className="text-blue-700">•</span>
          <span>Fast copy-and-paste workflow</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <div className="flex items-center justify-between mb-2 h-8">
            <label htmlFor="input" className="block text-sm font-medium text-gray-700">
              Input
            </label>
            <div className="flex gap-2">
              {tool.exampleInput && (
                <Button
                  onClick={handleTryExample}
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  aria-label={`Try example input for ${tool.name}`}
                >
                  Load Example
                </Button>
              )}
              {input && (
                <Button
                  onClick={() => {
                    setInput('');
                    setOutput(null);
                  }}
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  aria-label="Clear input"
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
          <textarea
            id="input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={tool.exampleInput || "Enter your text here..."}
            className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none font-mono text-sm"
            aria-describedby="input-description"
          />
          <p id="input-description" className="sr-only">
            Enter your content to process with the {tool.name}. Press Ctrl+Enter or Cmd+Enter to run the tool.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2 h-8">
            <label className="block text-sm font-medium text-gray-700">
              Output
            </label>
            {output && (
              <Button
                onClick={handleCopy}
                variant="outline"
                size="sm"
                className="text-xs h-7"
              >
                <Copy className="w-4 h-4 mr-1" />
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            )}
          </div>

          {output ? (
            typeof output === 'string' ? (
              <textarea
                value={output}
                readOnly
                className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-sm"
                aria-label="Tool output"
              />
            ) : output.type === 'stats' ? (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-300 h-48 overflow-y-auto">
                <div className="space-y-3">
                  {output.data.map((stat, index) => (
                    <div key={index} className={`${typeof stat.value === 'string' && stat.value.length > 50 ? 'flex flex-col gap-1' : 'flex justify-between items-center'}`}>
                      <span className="text-gray-700 font-medium text-sm">{stat.label}</span>
                      <span className={`${typeof stat.value === 'string' && stat.value.length > 50 ? 'text-sm text-gray-800' : 'text-xl font-bold text-gray-900'}`}>
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null
          ) : (
            <div className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 flex flex-col items-center justify-center text-gray-500 text-sm">
              <p className="font-medium mb-1">Output will appear here</p>
              <p className="text-xs text-gray-400">
                {input ? 'Click "Run Tool" to process' : 'Add input text to get started'}
              </p>
            </div>
          )}
        </div>
      </div>

      <Button
        onClick={handleRun}
        disabled={!input.trim()}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-6 text-lg"
      >
        <Play className="w-5 h-5 mr-2" />
        Run Tool
      </Button>
    </div>
  );
}
