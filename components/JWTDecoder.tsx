'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Copy, CircleAlert as AlertCircle, CircleCheck as CheckCircle2, Key, FileJson, Shield, Clock } from 'lucide-react';

interface DecodedJWT {
  header: any;
  payload: any;
  signature: string;
  headerRaw: string;
  payloadRaw: string;
  isExpired: boolean | null;
  expirationTime: string | null;
  issuedAtTime: string | null;
  notBeforeTime: string | null;
}

const EXAMPLE_JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE5MTYyMzkwMjIsIm5iZiI6MTUxNjIzOTAyMiwiZW1haWwiOiJqb2huLmRvZUBleGFtcGxlLmNvbSIsInJvbGUiOiJ1c2VyIn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

function base64UrlDecode(input: string): string {
  let base64 = input.replace(/-/g, '+').replace(/_/g, '/');

  while (base64.length % 4) {
    base64 += '=';
  }

  try {
    return decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
  } catch (e) {
    return atob(base64);
  }
}

function formatUnixTimestamp(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short'
  });
}

export default function JWTDecoder() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<DecodedJWT | null>(null);
  const [error, setError] = useState('');
  const [copiedSection, setCopiedSection] = useState('');

  const decodeJWT = (token: string): DecodedJWT => {
    const parts = token.trim().split('.');

    if (parts.length !== 3) {
      throw new Error('Invalid JWT format. Token must have 3 parts separated by dots (header.payload.signature).');
    }

    const [headerB64, payloadB64, signature] = parts;

    let headerRaw: string;
    let payloadRaw: string;
    let header: any;
    let payload: any;

    try {
      headerRaw = base64UrlDecode(headerB64);
      header = JSON.parse(headerRaw);
    } catch (e) {
      throw new Error('Invalid header: Unable to decode or parse JSON.');
    }

    try {
      payloadRaw = base64UrlDecode(payloadB64);
      payload = JSON.parse(payloadRaw);
    } catch (e) {
      throw new Error('Invalid payload: Unable to decode or parse JSON.');
    }

    const currentTime = Math.floor(Date.now() / 1000);
    let isExpired: boolean | null = null;
    let expirationTime: string | null = null;
    let issuedAtTime: string | null = null;
    let notBeforeTime: string | null = null;

    if (payload.exp) {
      isExpired = currentTime > payload.exp;
      expirationTime = formatUnixTimestamp(payload.exp);
    }

    if (payload.iat) {
      issuedAtTime = formatUnixTimestamp(payload.iat);
    }

    if (payload.nbf) {
      notBeforeTime = formatUnixTimestamp(payload.nbf);
    }

    return {
      header,
      payload,
      signature,
      headerRaw,
      payloadRaw,
      isExpired,
      expirationTime,
      issuedAtTime,
      notBeforeTime
    };
  };

  const handleDecode = () => {
    if (!input.trim()) {
      setError('Please paste a JWT token to decode.');
      setResult(null);
      return;
    }

    try {
      const decoded = decodeJWT(input);
      setResult(decoded);
      setError('');
    } catch (e: any) {
      setError(e.message || 'Invalid JWT token.');
      setResult(null);
    }
  };

  const handleClear = () => {
    setInput('');
    setResult(null);
    setError('');
  };

  const handleLoadExample = () => {
    setInput(EXAMPLE_JWT);
    setError('');
  };

  const handleCopy = async (text: string, section: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(''), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-md p-6 md:p-8">
      <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            JWT Decoder
          </h1>
          <p className="text-gray-600 mb-4">
            Decode JSON Web Tokens (JWT) instantly in your browser. Inspect header, payload, expiration, and signature structure for debugging authentication and API tokens.
          </p>
          <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <Shield className="h-4 w-4 text-blue-600 shrink-0" />
            <div className="flex items-center gap-2 text-sm text-blue-900 flex-wrap">
              <span className="font-medium">Runs in your browser</span>
              <span className="text-blue-700">•</span>
              <span>No signup required</span>
              <span className="text-blue-700">•</span>
              <span>Tokens never leave your device</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">JWT Token Input</h2>
            </div>

            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your JWT token here...

Example format:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
              className="min-h-[200px] font-mono text-xs resize-none"
            />

            <div className="mt-3 text-xs text-gray-600">
              <span>{input.length} characters</span>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <Button onClick={handleDecode}>
                Decode
              </Button>
              <Button onClick={handleLoadExample} variant="outline" size="sm">
                Example
              </Button>
              <Button onClick={handleClear} variant="outline" size="sm">
                Clear
              </Button>
            </div>

            {error && (
              <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-900">{error}</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm overflow-auto max-h-[600px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Decoded Result</h2>
            </div>

            {!result && (
              <div className="text-center py-12 text-gray-500">
                <FileJson className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Paste a JWT token and click Decode</p>
              </div>
            )}

            {result && (
              <div className="space-y-4">
                {result.isExpired !== null && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Token Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2">
                        {result.isExpired ? (
                          <>
                            <Badge variant="destructive">Expired</Badge>
                            <span className="text-sm text-gray-600">This token has expired</span>
                          </>
                        ) : (
                          <>
                            <Badge className="bg-green-100 text-green-800 border-green-200">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Valid
                            </Badge>
                            <span className="text-sm text-gray-600">Token has not expired</span>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base flex items-center gap-2">
                        <FileJson className="w-4 h-4" />
                        Header
                      </CardTitle>
                      <Button
                        onClick={() => handleCopy(JSON.stringify(result.header, null, 2), 'header')}
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        {copiedSection === 'header' ? 'Copied!' : 'Copy'}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-gray-50 p-3 rounded-lg overflow-x-auto text-xs font-mono">
                      {JSON.stringify(result.header, null, 2)}
                    </pre>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base flex items-center gap-2">
                        <FileJson className="w-4 h-4" />
                        Payload
                      </CardTitle>
                      <Button
                        onClick={() => handleCopy(JSON.stringify(result.payload, null, 2), 'payload')}
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        {copiedSection === 'payload' ? 'Copied!' : 'Copy'}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-gray-50 p-3 rounded-lg overflow-x-auto text-xs font-mono">
                      {JSON.stringify(result.payload, null, 2)}
                    </pre>
                  </CardContent>
                </Card>

                {(result.expirationTime || result.issuedAtTime || result.notBeforeTime) && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Time Claims
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {result.issuedAtTime && (
                        <div>
                          <p className="text-xs font-semibold text-gray-600 mb-1">Issued At (iat)</p>
                          <p className="text-sm text-gray-900">{result.issuedAtTime}</p>
                        </div>
                      )}
                      {result.expirationTime && (
                        <div>
                          <p className="text-xs font-semibold text-gray-600 mb-1">Expires At (exp)</p>
                          <p className="text-sm text-gray-900">{result.expirationTime}</p>
                        </div>
                      )}
                      {result.notBeforeTime && (
                        <div>
                          <p className="text-xs font-semibold text-gray-600 mb-1">Not Before (nbf)</p>
                          <p className="text-sm text-gray-900">{result.notBeforeTime}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Signature
                      </CardTitle>
                      <Button
                        onClick={() => handleCopy(result.signature, 'signature')}
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        {copiedSection === 'signature' ? 'Copied!' : 'Copy'}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs font-mono bg-gray-50 p-3 rounded-lg break-all">
                      {result.signature}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Note: Signature verification requires the secret key and is not performed by this tool.
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What are JWT Tokens?
          </h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              JSON Web Tokens (JWT) are a compact, URL-safe means of representing claims to be transferred between two parties. JWTs are widely used for authentication and authorization in modern web applications, mobile apps, and APIs. A JWT consists of three parts separated by dots: the header, the payload, and the signature.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The header typically contains the token type (JWT) and the signing algorithm being used. The payload contains the claims, which are statements about an entity (usually the user) and additional data such as expiration time, issued-at time, and user roles. The signature is used to verify that the token has not been tampered with and to validate its authenticity when a secret key is available.
            </p>
            <p className="text-gray-700 leading-relaxed">
              This JWT Decoder helps developers inspect and debug JWT tokens by decoding the base64url-encoded header and payload sections. You can view all claims, check expiration times, and understand the token structure without needing to verify the signature. This is particularly useful when debugging authentication flows, inspecting API responses, or understanding how third-party authentication services structure their tokens.
            </p>
          </div>
        </div>

    </div>
  );
}
