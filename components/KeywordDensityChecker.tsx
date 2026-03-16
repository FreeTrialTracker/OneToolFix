'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface KeywordStat {
  keyword: string;
  count: number;
  density: string;
}

export default function KeywordDensityChecker() {
  const [text, setText] = useState('');
  const [targetKeyword, setTargetKeyword] = useState('');
  const [keywords, setKeywords] = useState<KeywordStat[]>([]);
  const [totalWords, setTotalWords] = useState(0);

  const analyzeKeywords = () => {
    if (!text.trim()) return;

    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2);

    const wordCount = words.length;
    setTotalWords(wordCount);

    const frequency: { [key: string]: number } = {};
    words.forEach(word => {
      frequency[word] = (frequency[word] || 0) + 1;
    });

    const keywordList: KeywordStat[] = Object.entries(frequency)
      .map(([keyword, count]) => ({
        keyword,
        count,
        density: ((count / wordCount) * 100).toFixed(2)
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20);

    setKeywords(keywordList);
  };

  const targetKeywordDensity = targetKeyword.trim()
    ? keywords.find(k => k.keyword === targetKeyword.toLowerCase())
    : null;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Text Input</CardTitle>
          <CardDescription>Paste your content to analyze keyword density</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="text">Your Content</Label>
            <Textarea
              id="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your content here..."
              className="min-h-[200px] font-mono text-sm"
            />
          </div>
          <div>
            <Label htmlFor="keyword">Target Keyword (Optional)</Label>
            <Input
              id="keyword"
              value={targetKeyword}
              onChange={(e) => setTargetKeyword(e.target.value)}
              placeholder="Enter a specific keyword to track"
            />
          </div>
          <Button onClick={analyzeKeywords} className="w-full">
            Analyze Keywords
          </Button>
        </CardContent>
      </Card>

      {keywords.length > 0 && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Content Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Words</p>
                  <p className="text-2xl font-bold">{totalWords}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Unique Keywords</p>
                  <p className="text-2xl font-bold">{keywords.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {targetKeywordDensity && (
            <Card className="border-green-500">
              <CardHeader>
                <CardTitle>Target Keyword Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{targetKeywordDensity.keyword}</span>
                    <span className="text-muted-foreground">
                      {targetKeywordDensity.count} occurrences
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-green-600">
                    {targetKeywordDensity.density}%
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {parseFloat(targetKeywordDensity.density) < 1
                      ? 'Consider increasing keyword usage'
                      : parseFloat(targetKeywordDensity.density) > 3
                      ? 'Warning: Keyword density is high, may appear as over-optimization'
                      : 'Keyword density is within optimal range (1-3%)'}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Top 20 Keywords</CardTitle>
              <CardDescription>Keywords ranked by frequency (excluding words under 3 characters)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Rank</th>
                      <th className="text-left p-2">Keyword</th>
                      <th className="text-right p-2">Count</th>
                      <th className="text-right p-2">Density</th>
                    </tr>
                  </thead>
                  <tbody>
                    {keywords.map((kw, index) => (
                      <tr key={kw.keyword} className="border-b">
                        <td className="p-2 text-muted-foreground">{index + 1}</td>
                        <td className="p-2 font-medium">{kw.keyword}</td>
                        <td className="p-2 text-right">{kw.count}</td>
                        <td className="p-2 text-right font-mono">{kw.density}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
