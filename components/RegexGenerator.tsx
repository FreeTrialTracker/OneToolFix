'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Copy, Check } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface RegexPattern {
  name: string;
  pattern: string;
  description: string;
  example: string;
}

const REGEX_PATTERNS: RegexPattern[] = [
  {
    name: 'Email Address',
    pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
    description: 'Validates standard email addresses',
    example: 'user@example.com'
  },
  {
    name: 'URL',
    pattern: '^https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)$',
    description: 'Matches HTTP and HTTPS URLs',
    example: 'https://www.example.com'
  },
  {
    name: 'Phone Number (US)',
    pattern: '^(\\+1)?[\\s.-]?\\(?[0-9]{3}\\)?[\\s.-]?[0-9]{3}[\\s.-]?[0-9]{4}$',
    description: 'Validates US phone numbers in various formats',
    example: '(555) 123-4567'
  },
  {
    name: 'Date (YYYY-MM-DD)',
    pattern: '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$',
    description: 'Matches dates in ISO format',
    example: '2024-12-31'
  },
  {
    name: 'Time (HH:MM)',
    pattern: '^([0-1][0-9]|2[0-3]):[0-5][0-9]$',
    description: 'Validates 24-hour time format',
    example: '14:30'
  },
  {
    name: 'Hexadecimal Color',
    pattern: '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$',
    description: 'Matches hex color codes',
    example: '#FF5733'
  },
  {
    name: 'IP Address (IPv4)',
    pattern: '^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$',
    description: 'Validates IPv4 addresses',
    example: '192.168.1.1'
  },
  {
    name: 'Username',
    pattern: '^[a-zA-Z0-9_-]{3,16}$',
    description: 'Alphanumeric username, 3-16 characters',
    example: 'user_name123'
  },
  {
    name: 'Password (Strong)',
    pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$',
    description: 'At least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char',
    example: 'MyPass123!'
  },
  {
    name: 'Credit Card',
    pattern: '^[0-9]{4}[\\s-]?[0-9]{4}[\\s-]?[0-9]{4}[\\s-]?[0-9]{4}$',
    description: 'Matches credit card format',
    example: '1234 5678 9012 3456'
  },
  {
    name: 'ZIP Code (US)',
    pattern: '^[0-9]{5}(-[0-9]{4})?$',
    description: 'Validates US ZIP codes',
    example: '12345-6789'
  },
  {
    name: 'Digits Only',
    pattern: '^[0-9]+$',
    description: 'Only numeric digits',
    example: '123456'
  },
  {
    name: 'Alphanumeric',
    pattern: '^[a-zA-Z0-9]+$',
    description: 'Letters and numbers only',
    example: 'abc123XYZ'
  },
  {
    name: 'Letters Only',
    pattern: '^[a-zA-Z]+$',
    description: 'Only alphabetic characters',
    example: 'abcXYZ'
  },
  {
    name: 'Whitespace',
    pattern: '\\s+',
    description: 'Matches one or more whitespace characters',
    example: '   '
  }
];

export default function RegexGenerator() {
  const [selectedPattern, setSelectedPattern] = useState<RegexPattern | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSelectPattern = (pattern: RegexPattern) => {
    setSelectedPattern(pattern);
    setCopied(false);
  };

  const handleCopy = () => {
    if (selectedPattern) {
      navigator.clipboard.writeText(selectedPattern.pattern);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setSelectedPattern(null);
    setCopied(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Regex Pattern Generator</CardTitle>
          <CardDescription>
            Select a common regex pattern to use in your code
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Select a Pattern</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-2">
              {REGEX_PATTERNS.map((pattern, index) => (
                <Button
                  key={index}
                  variant={selectedPattern?.name === pattern.name ? 'default' : 'outline'}
                  className="h-auto py-3 px-4 text-left justify-start"
                  onClick={() => handleSelectPattern(pattern)}
                >
                  <div className="flex flex-col items-start w-full">
                    <span className="font-semibold text-sm">{pattern.name}</span>
                    <span className="text-xs text-gray-500 mt-1">{pattern.example}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {selectedPattern && (
            <>
              <div className="border-t pt-4">
                <div className="mb-2">
                  <Label className="text-base font-semibold">{selectedPattern.name}</Label>
                  <p className="text-sm text-gray-600 mt-1">{selectedPattern.description}</p>
                </div>

                <div className="space-y-2">
                  <Label>Regular Expression Pattern</Label>
                  <div className="relative">
                    <Textarea
                      value={selectedPattern.pattern}
                      readOnly
                      className="font-mono text-sm bg-slate-50 min-h-[80px]"
                    />
                    <Button
                      onClick={handleCopy}
                      size="sm"
                      variant="outline"
                      className="absolute top-2 right-2"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Example Match</Label>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <code className="text-sm font-mono text-green-900">{selectedPattern.example}</code>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>JavaScript Usage</Label>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                    <code className="text-xs font-mono text-slate-900 whitespace-pre-wrap">
                      {`const regex = /${selectedPattern.pattern}/;\nconst isValid = regex.test('${selectedPattern.example}'); // true`}
                    </code>
                  </div>
                </div>
              </div>

              <Button onClick={handleClear} variant="outline" className="w-full">
                Clear Selection
              </Button>
            </>
          )}

          {!selectedPattern && (
            <div className="text-center py-8 text-gray-500">
              <p>Select a pattern above to view the regular expression</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
