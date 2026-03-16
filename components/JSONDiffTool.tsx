'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { GitCompare } from 'lucide-react';

interface DiffResult {
  added: string[];
  removed: string[];
  modified: string[];
}

export default function JSONDiffTool() {
  const [json1, setJson1] = useState('');
  const [json2, setJson2] = useState('');
  const [diff, setDiff] = useState<DiffResult | null>(null);
  const [error, setError] = useState('');

  const findDifferences = (obj1: any, obj2: any, path = ''): DiffResult => {
    const result: DiffResult = { added: [], removed: [], modified: [] };

    const keys1 = obj1 && typeof obj1 === 'object' ? Object.keys(obj1) : [];
    const keys2 = obj2 && typeof obj2 === 'object' ? Object.keys(obj2) : [];
    const allKeys = new Set([...keys1, ...keys2]);

    allKeys.forEach(key => {
      const newPath = path ? `${path}.${key}` : key;
      const hasKey1 = keys1.includes(key);
      const hasKey2 = keys2.includes(key);

      if (!hasKey2) {
        result.removed.push(`${newPath}: ${JSON.stringify(obj1[key])}`);
      } else if (!hasKey1) {
        result.added.push(`${newPath}: ${JSON.stringify(obj2[key])}`);
      } else {
        const val1 = obj1[key];
        const val2 = obj2[key];

        if (typeof val1 === 'object' && typeof val2 === 'object' && val1 !== null && val2 !== null) {
          const nested = findDifferences(val1, val2, newPath);
          result.added.push(...nested.added);
          result.removed.push(...nested.removed);
          result.modified.push(...nested.modified);
        } else if (JSON.stringify(val1) !== JSON.stringify(val2)) {
          result.modified.push(`${newPath}: ${JSON.stringify(val1)} → ${JSON.stringify(val2)}`);
        }
      }
    });

    return result;
  };

  const compareJSON = () => {
    if (!json1.trim() || !json2.trim()) {
      setError('Please enter both JSON objects to compare');
      setDiff(null);
      return;
    }

    try {
      const parsed1 = JSON.parse(json1);
      const parsed2 = JSON.parse(json2);
      const differences = findDifferences(parsed1, parsed2);
      setDiff(differences);
      setError('');
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setDiff(null);
    }
  };

  const handleClear = () => {
    setJson1('');
    setJson2('');
    setDiff(null);
    setError('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>JSON Diff Tool</CardTitle>
          <CardDescription>
            Compare two JSON objects and see the differences between them
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="json1">JSON Object 1</Label>
              <Textarea
                id="json1"
                value={json1}
                onChange={(e) => setJson1(e.target.value)}
                placeholder='{"name":"John","age":30}'
                className="min-h-[200px] font-mono text-sm"
              />
            </div>
            <div>
              <Label htmlFor="json2">JSON Object 2</Label>
              <Textarea
                id="json2"
                value={json2}
                onChange={(e) => setJson2(e.target.value)}
                placeholder='{"name":"Jane","age":30}'
                className="min-h-[200px] font-mono text-sm"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={compareJSON} className="flex-1">
              <GitCompare className="w-4 h-4 mr-2" />
              Compare JSON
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

          {diff && (
            <div className="space-y-4">
              {diff.added.length > 0 && (
                <Card className="border-green-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-green-800">
                      Added ({diff.added.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      {diff.added.map((item, i) => (
                        <div key={i} className="text-sm font-mono text-green-700 bg-green-50 p-2 rounded">
                          + {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {diff.removed.length > 0 && (
                <Card className="border-red-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-red-800">
                      Removed ({diff.removed.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      {diff.removed.map((item, i) => (
                        <div key={i} className="text-sm font-mono text-red-700 bg-red-50 p-2 rounded">
                          - {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {diff.modified.length > 0 && (
                <Card className="border-yellow-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-yellow-800">
                      Modified ({diff.modified.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      {diff.modified.map((item, i) => (
                        <div key={i} className="text-sm font-mono text-yellow-700 bg-yellow-50 p-2 rounded">
                          ~ {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {diff.added.length === 0 && diff.removed.length === 0 && diff.modified.length === 0 && (
                <Card className="border-blue-200">
                  <CardContent className="pt-6">
                    <p className="text-center text-blue-800">
                      No differences found. The JSON objects are identical.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
