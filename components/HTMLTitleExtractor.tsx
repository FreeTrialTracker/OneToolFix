'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CircleAlert as AlertCircle, CircleCheck as CheckCircle, Info } from 'lucide-react';

interface TitleInfo {
  title: string;
  length: number;
  pixelWidth: number;
}

export default function HTMLTitleExtractor() {
  const [html, setHtml] = useState('');
  const [titleInfo, setTitleInfo] = useState<TitleInfo | null>(null);
  const [analyzed, setAnalyzed] = useState(false);

  const estimatePixelWidth = (text: string): number => {
    const avgCharWidth = 5.5;
    return Math.round(text.length * avgCharWidth);
  };

  const extractTitle = () => {
    const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/i);

    if (titleMatch && titleMatch[1]) {
      const title = titleMatch[1].trim();
      setTitleInfo({
        title,
        length: title.length,
        pixelWidth: estimatePixelWidth(title)
      });
    } else {
      setTitleInfo(null);
    }

    setAnalyzed(true);
  };

  const getStatus = () => {
    if (!titleInfo) return null;

    if (titleInfo.length === 0) {
      return {
        type: 'error' as const,
        message: 'Title is empty'
      };
    }

    if (titleInfo.length < 30) {
      return {
        type: 'warning' as const,
        message: 'Title is too short. Aim for 50-60 characters for optimal SEO.'
      };
    }

    if (titleInfo.length > 70) {
      return {
        type: 'warning' as const,
        message: 'Title may be truncated in search results. Keep it under 60 characters.'
      };
    }

    if (titleInfo.pixelWidth > 600) {
      return {
        type: 'warning' as const,
        message: 'Title is too wide and will likely be cut off in Google search results.'
      };
    }

    return {
      type: 'success' as const,
      message: 'Title length is optimal for SEO!'
    };
  };

  const status = getStatus();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>HTML Input</CardTitle>
          <CardDescription>Paste HTML code to extract and analyze the title tag</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="html">HTML Code</Label>
            <Textarea
              id="html"
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              placeholder="<html>&#10;<head>&#10;  <title>Your Page Title Here</title>&#10;</head>&#10;</html>"
              className="min-h-[200px] font-mono text-sm"
            />
          </div>
          <Button onClick={extractTitle} className="w-full">
            Extract Title
          </Button>
        </CardContent>
      </Card>

      {analyzed && (
        <>
          {titleInfo ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Extracted Title</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-lg font-medium">{titleInfo.title}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Title Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Character Count</p>
                      <p className="text-2xl font-bold">{titleInfo.length}</p>
                      <p className="text-xs text-muted-foreground">Recommended: 50-60</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Estimated Pixel Width</p>
                      <p className="text-2xl font-bold">{titleInfo.pixelWidth}px</p>
                      <p className="text-xs text-muted-foreground">Max: ~600px</p>
                    </div>
                  </div>

                  {status && (
                    <div
                      className={`flex gap-3 p-3 rounded-lg ${
                        status.type === 'error'
                          ? 'bg-red-50 border border-red-200'
                          : status.type === 'warning'
                          ? 'bg-yellow-50 border border-yellow-200'
                          : 'bg-green-50 border border-green-200'
                      }`}
                    >
                      {status.type === 'error' || status.type === 'warning' ? (
                        <AlertCircle
                          className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                            status.type === 'error' ? 'text-red-600' : 'text-yellow-600'
                          }`}
                        />
                      ) : (
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      )}
                      <p className="text-sm">{status.message}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Google SERP Preview</CardTitle>
                  <CardDescription>How your title might appear in Google search results</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg p-4 bg-white">
                    <div className="text-blue-800 text-xl font-normal hover:underline cursor-pointer">
                      {titleInfo.title.length > 60
                        ? titleInfo.title.substring(0, 60) + '...'
                        : titleInfo.title}
                    </div>
                    <div className="text-green-700 text-sm mt-1">
                      https://example.com › page
                    </div>
                    <div className="text-gray-600 text-sm mt-2">
                      This is a preview of how your title tag will appear in Google search
                      results. Titles longer than 60 characters may be truncated.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-800">
                  <AlertCircle className="h-5 w-5" />
                  No Title Found
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-red-700">
                  No &lt;title&gt; tag was found in the provided HTML. Every page should have
                  a unique, descriptive title tag in the &lt;head&gt; section.
                </p>
              </CardContent>
            </Card>
          )}

          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-600" />
                Title Tag Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li>Keep titles between 50-60 characters</li>
                <li>Include target keywords near the beginning</li>
                <li>Make titles unique for each page</li>
                <li>Write compelling titles that encourage clicks</li>
                <li>Avoid keyword stuffing</li>
                <li>Include your brand name when appropriate</li>
              </ul>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
