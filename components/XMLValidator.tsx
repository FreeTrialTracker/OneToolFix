'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CircleCheck as CheckCircle, CircleAlert as AlertCircle, Shield } from 'lucide-react';

export default function XMLValidator() {
  const [input, setInput] = useState('');
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [error, setError] = useState('');
  const [details, setDetails] = useState<string[]>([]);

  const validateXML = () => {
    if (!input.trim()) {
      setError('Please enter XML to validate');
      setIsValid(null);
      setDetails([]);
      return;
    }

    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(input, 'text/xml');

      const parseError = xmlDoc.querySelector('parsererror');

      if (parseError) {
        setIsValid(false);
        setError(parseError.textContent || 'XML parsing failed');
        setDetails([]);
      } else {
        setIsValid(true);
        setError('');

        const rootElement = xmlDoc.documentElement;
        const elementCount = xmlDoc.getElementsByTagName('*').length;
        const detailsList = [
          `Root element: <${rootElement.tagName}>`,
          `Total elements: ${elementCount}`,
          `Document is well-formed`
        ];

        setDetails(detailsList);
      }
    } catch (e: any) {
      setIsValid(false);
      setError(`Validation error: ${e.message}`);
      setDetails([]);
    }
  };

  const handleClear = () => {
    setInput('');
    setIsValid(null);
    setError('');
    setDetails([]);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>XML Validator Tool</CardTitle>
          <CardDescription>
            Validate XML structure and check for syntax errors
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="input">XML Input</Label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='<root><item>value</item></root>'
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={validateXML} className="flex-1">
              <Shield className="w-4 h-4 mr-2" />
              Validate XML
            </Button>
            <Button onClick={handleClear} variant="outline">
              Clear
            </Button>
          </div>

          {isValid !== null && (
            <Card className={isValid ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  {isValid ? (
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h3 className={`font-semibold mb-2 ${isValid ? 'text-green-800' : 'text-red-800'}`}>
                      {isValid ? 'Valid XML' : 'Invalid XML'}
                    </h3>
                    {error && (
                      <p className="text-sm text-red-700 mb-2">{error}</p>
                    )}
                    {details.length > 0 && (
                      <div className="space-y-1">
                        {details.map((detail, i) => (
                          <p key={i} className="text-sm text-green-700">
                            {detail}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
