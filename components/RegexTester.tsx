'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { CircleAlert as AlertCircle, CircleCheck as CheckCircle2, Search, FileText, Copy } from 'lucide-react';

interface RegexMatch {
  fullMatch: string;
  index: number;
  groups: string[];
}

const EXAMPLE_PATTERN = '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$';
const EXAMPLE_TEXT = `alice@example.com
invalid-email
bob@test.co
test@domain
charlie@company.org`;

export default function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [testText, setTestText] = useState('');
  const [flagG, setFlagG] = useState(true);
  const [flagI, setFlagI] = useState(false);
  const [flagM, setFlagM] = useState(true);
  const [matches, setMatches] = useState<RegexMatch[]>([]);
  const [error, setError] = useState('');
  const [hasRun, setHasRun] = useState(false);
  const [copiedSection, setCopiedSection] = useState('');

  const buildRegex = (patternStr: string): RegExp => {
    let flags = '';
    if (flagG) flags += 'g';
    if (flagI) flags += 'i';
    if (flagM) flags += 'm';

    return new RegExp(patternStr, flags);
  };

  const getRegexMatches = (regex: RegExp, text: string): RegexMatch[] => {
    const results: RegexMatch[] = [];

    if (regex.flags.includes('g')) {
      let match;
      while ((match = regex.exec(text)) !== null) {
        results.push({
          fullMatch: match[0],
          index: match.index,
          groups: match.slice(1)
        });

        if (match.index === regex.lastIndex) {
          regex.lastIndex++;
        }
      }
    } else {
      const match = regex.exec(text);
      if (match) {
        results.push({
          fullMatch: match[0],
          index: match.index,
          groups: match.slice(1)
        });
      }
    }

    return results;
  };

  const handleTest = () => {
    if (!pattern.trim()) {
      setError('Please enter a regex pattern.');
      setMatches([]);
      setHasRun(false);
      return;
    }

    if (!testText.trim()) {
      setError('Please enter test text.');
      setMatches([]);
      setHasRun(false);
      return;
    }

    try {
      const regex = buildRegex(pattern);
      const foundMatches = getRegexMatches(regex, testText);
      setMatches(foundMatches);
      setError('');
      setHasRun(true);
    } catch (e: any) {
      setError(`Invalid regex pattern: ${e.message}`);
      setMatches([]);
      setHasRun(false);
    }
  };

  const handleClear = () => {
    setPattern('');
    setTestText('');
    setMatches([]);
    setError('');
    setHasRun(false);
  };

  const handleLoadExample = () => {
    setPattern(EXAMPLE_PATTERN);
    setTestText(EXAMPLE_TEXT);
    setError('');
    setHasRun(false);
  };

  const handleCopy = async (text: string, section: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(''), 2000);
  };

  const highlightMatches = (text: string, matches: RegexMatch[]): JSX.Element[] => {
    if (matches.length === 0) {
      return [<span key="0">{text}</span>];
    }

    const parts: JSX.Element[] = [];
    let lastIndex = 0;

    const sortedMatches = [...matches].sort((a, b) => a.index - b.index);

    sortedMatches.forEach((match, idx) => {
      if (match.index > lastIndex) {
        parts.push(
          <span key={`text-${idx}`}>
            {text.substring(lastIndex, match.index)}
          </span>
        );
      }

      parts.push(
        <mark
          key={`match-${idx}`}
          className="bg-yellow-200 font-semibold px-0.5 rounded"
        >
          {match.fullMatch}
        </mark>
      );

      lastIndex = match.index + match.fullMatch.length;
    });

    if (lastIndex < text.length) {
      parts.push(
        <span key="text-end">{text.substring(lastIndex)}</span>
      );
    }

    return parts;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-md p-6 md:p-8">
      <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Regex Tester
          </h1>
          <p className="text-gray-600 mb-4">
            Test regular expressions, inspect matches, and validate regex patterns instantly in your browser with visual highlighting and capture group display.
          </p>
          <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-blue-900 flex-wrap">
              <span className="font-medium">Runs in your browser</span>
              <span className="text-blue-700">•</span>
              <span>No signup required</span>
              <span className="text-blue-700">•</span>
              <span>Visual match highlighting</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="space-y-4">
              <div>
                <Label htmlFor="pattern" className="text-sm font-semibold text-gray-900 mb-2 block">
                  Regular Expression Pattern
                </Label>
                <Input
                  id="pattern"
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  placeholder="Enter your regex pattern (e.g., ^\w+@\w+\.\w+$)"
                  className="font-mono"
                />
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-900 mb-2 block">
                  Flags
                </Label>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="flag-g"
                      checked={flagG}
                      onCheckedChange={(checked) => setFlagG(checked as boolean)}
                    />
                    <Label htmlFor="flag-g" className="text-sm cursor-pointer">
                      <strong>g</strong> - Global (find all matches)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="flag-i"
                      checked={flagI}
                      onCheckedChange={(checked) => setFlagI(checked as boolean)}
                    />
                    <Label htmlFor="flag-i" className="text-sm cursor-pointer">
                      <strong>i</strong> - Case insensitive
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="flag-m"
                      checked={flagM}
                      onCheckedChange={(checked) => setFlagM(checked as boolean)}
                    />
                    <Label htmlFor="flag-m" className="text-sm cursor-pointer">
                      <strong>m</strong> - Multiline
                    </Label>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="test-text" className="text-sm font-semibold text-gray-900 mb-2 block">
                  Test Text
                </Label>
                <Textarea
                  id="test-text"
                  value={testText}
                  onChange={(e) => setTestText(e.target.value)}
                  placeholder="Enter text to test your regex pattern against..."
                  className="min-h-[200px] font-mono text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <Button onClick={handleTest}>
                  Test
                </Button>
                <Button onClick={handleLoadExample} variant="outline" size="sm">
                  Example
                </Button>
                <Button onClick={handleClear} variant="outline" size="sm">
                  Clear
                </Button>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-900">{error}</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm overflow-auto max-h-[600px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Results</h2>
              {matches.length > 0 && (
                <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                  {matches.length} {matches.length === 1 ? 'match' : 'matches'}
                </Badge>
              )}
            </div>

            {!hasRun && (
              <div className="text-center py-12 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Enter a pattern and test text, then click Test</p>
              </div>
            )}

            {hasRun && matches.length === 0 && (
              <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-600 font-medium">No matches found</p>
                <p className="text-sm text-gray-500 mt-1">
                  The pattern did not match any text
                </p>
              </div>
            )}

            {hasRun && matches.length > 0 && (
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                      Match Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-gray-700">
                      <strong>{matches.length}</strong> {matches.length === 1 ? 'match' : 'matches'} found
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Highlighted Text</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap break-words">
                      {highlightMatches(testText, matches)}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Match Details</CardTitle>
                      <Button
                        onClick={() => handleCopy(matches.map(m => m.fullMatch).join('\n'), 'matches')}
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        {copiedSection === 'matches' ? 'Copied!' : 'Copy All'}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                      {matches.map((match, idx) => (
                        <div key={idx} className="border-b border-gray-100 pb-3 last:border-0">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="outline" className="text-xs">
                              Match {idx + 1}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              Index: {match.index}
                            </span>
                          </div>
                          <div className="bg-gray-50 p-2 rounded font-mono text-sm break-all">
                            {match.fullMatch}
                          </div>
                          {match.groups.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs font-semibold text-gray-600 mb-1">
                                Capture Groups:
                              </p>
                              {match.groups.map((group, gIdx) => (
                                <div key={gIdx} className="text-xs text-gray-700 ml-2">
                                  Group {gIdx + 1}: <code className="bg-gray-100 px-1 rounded">{group || '(empty)'}</code>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What is Regular Expression Testing?
          </h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Regular expressions (regex) are powerful patterns used for matching and manipulating text. They are essential tools for developers working with validation, parsing, search-and-replace operations, and data extraction. A regex tester helps you develop and debug these patterns by showing exactly what text matches your expression and why.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Common use cases include validating email addresses, phone numbers, and URLs, extracting data from log files and structured text, parsing configuration files and code, cleaning and transforming text data, and implementing search functionality. This tool provides real-time feedback with visual highlighting, making it easy to understand how your pattern behaves and identify issues.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The Regex Tester supports standard JavaScript regex flags: the global flag (g) finds all matches instead of stopping after the first, the case-insensitive flag (i) ignores letter case when matching, and the multiline flag (m) treats beginning and end characters (^ and $) as working per line instead of per string. Use this tool to build confidence in your regex patterns before deploying them to production code.
            </p>
          </div>
        </div>

    </div>
  );
}
