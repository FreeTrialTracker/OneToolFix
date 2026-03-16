'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CircleAlert as AlertCircle, CircleCheck as CheckCircle, Info } from 'lucide-react';

interface Heading {
  level: number;
  text: string;
  line: number;
}

interface Issue {
  type: 'error' | 'warning' | 'info';
  message: string;
}

export default function HeadingStructureAnalyzer() {
  const [html, setHtml] = useState('');
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [analyzed, setAnalyzed] = useState(false);

  const analyzeHeadings = () => {
    const foundHeadings: Heading[] = [];
    const foundIssues: Issue[] = [];

    const lines = html.split('\n');
    const headingRegex = /<h([1-6])[^>]*>(.*?)<\/h\1>/gi;

    lines.forEach((line, index) => {
      let match;
      while ((match = headingRegex.exec(line)) !== null) {
        foundHeadings.push({
          level: parseInt(match[1]),
          text: match[2].replace(/<[^>]*>/g, '').trim(),
          line: index + 1
        });
      }
    });

    setHeadings(foundHeadings);

    if (foundHeadings.length === 0) {
      foundIssues.push({
        type: 'error',
        message: 'No headings found in the HTML'
      });
    }

    const h1Count = foundHeadings.filter(h => h.level === 1).length;
    if (h1Count === 0) {
      foundIssues.push({
        type: 'error',
        message: 'Missing H1 heading. Every page should have exactly one H1.'
      });
    } else if (h1Count > 1) {
      foundIssues.push({
        type: 'error',
        message: `Multiple H1 headings found (${h1Count}). Pages should have only one H1.`
      });
    }

    for (let i = 1; i < foundHeadings.length; i++) {
      const current = foundHeadings[i];
      const previous = foundHeadings[i - 1];

      if (current.level - previous.level > 1) {
        foundIssues.push({
          type: 'warning',
          message: `Heading level skip: H${previous.level} followed by H${current.level} at line ${current.line}. Consider using sequential heading levels.`
        });
      }
    }

    foundHeadings.forEach(heading => {
      if (!heading.text) {
        foundIssues.push({
          type: 'warning',
          message: `Empty H${heading.level} heading at line ${heading.line}`
        });
      } else if (heading.text.length > 70) {
        foundIssues.push({
          type: 'info',
          message: `Long H${heading.level} heading at line ${heading.line} (${heading.text.length} characters). Consider keeping headings under 70 characters.`
        });
      }
    });

    if (foundIssues.length === 0 && foundHeadings.length > 0) {
      foundIssues.push({
        type: 'info',
        message: 'Heading structure looks good! No issues found.'
      });
    }

    setIssues(foundIssues);
    setAnalyzed(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>HTML Input</CardTitle>
          <CardDescription>Paste your HTML code to analyze heading structure</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="html">HTML Code</Label>
            <Textarea
              id="html"
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              placeholder="<h1>Main Title</h1>&#10;<h2>Section Title</h2>&#10;<h3>Subsection</h3>"
              className="min-h-[200px] font-mono text-sm"
            />
          </div>
          <Button onClick={analyzeHeadings} className="w-full">
            Analyze Heading Structure
          </Button>
        </CardContent>
      </Card>

      {analyzed && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Issues & Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {issues.map((issue, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 p-3 rounded-lg ${
                      issue.type === 'error'
                        ? 'bg-red-50 border border-red-200'
                        : issue.type === 'warning'
                        ? 'bg-yellow-50 border border-yellow-200'
                        : 'bg-blue-50 border border-blue-200'
                    }`}
                  >
                    {issue.type === 'error' ? (
                      <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    ) : issue.type === 'warning' ? (
                      <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    )}
                    <p className="text-sm">{issue.message}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {headings.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Heading Hierarchy</CardTitle>
                <CardDescription>Visual representation of your heading structure</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {headings.map((heading, index) => (
                    <div
                      key={index}
                      style={{ paddingLeft: `${(heading.level - 1) * 20}px` }}
                      className="flex items-start gap-3"
                    >
                      <span className="inline-flex items-center justify-center w-12 h-6 text-xs font-mono bg-slate-200 rounded">
                        H{heading.level}
                      </span>
                      <span className="text-sm flex-1 pt-0.5">{heading.text}</span>
                      <span className="text-xs text-muted-foreground pt-1">
                        Line {heading.line}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Headings</p>
                  <p className="text-2xl font-bold">{headings.length}</p>
                </div>
                {[1, 2, 3, 4, 5, 6].map(level => {
                  const count = headings.filter(h => h.level === level).length;
                  if (count > 0) {
                    return (
                      <div key={level}>
                        <p className="text-sm text-muted-foreground">H{level} Count</p>
                        <p className="text-2xl font-bold">{count}</p>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-600" />
                Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li>Use exactly one H1 per page for the main title</li>
                <li>Follow sequential order (H1 → H2 → H3, avoid H1 → H3)</li>
                <li>Keep headings descriptive and concise</li>
                <li>Use headings to structure content logically</li>
                <li>Avoid skipping heading levels</li>
                <li>Ensure headings accurately describe the content that follows</li>
              </ul>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
