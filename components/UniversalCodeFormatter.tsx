'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Copy, Download, Code as Code2, CircleCheck as CheckCircle2, CircleAlert as AlertCircle, ArrowLeftRight, Sparkles } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type CodeLanguage = 'auto' | 'html' | 'css' | 'javascript' | 'json' | 'markdown' | 'url' | 'html-escaped' | 'regex';
type CodeAction = 'format' | 'minify' | 'validate' | 'markdown-to-html' | 'html-to-markdown' | 'escape-html' | 'unescape-html' | 'url-encode' | 'url-decode';
type ValidationStatus = 'idle' | 'valid' | 'error' | 'warning';

interface ValidationResult {
  status: ValidationStatus;
  message: string;
}

const EXAMPLES = {
  html: `<div class="card"><h2>Hello</h2><p>Example content</p></div>`,
  css: `.card{padding:16px;color:#222}.title{font-weight:bold}`,
  javascript: `const users=[{name:"Alice"},{name:"Bob"}];users.forEach(u=>console.log(u.name));`,
  json: `{"name":"Alice","country":"Thailand","active":true}`,
  markdown: `## Sample Heading

This is **bold** text with a [link](https://example.com).

- Item one
- Item two`,
  url: `https://example.com/search?q=hello world&lang=en`,
  regex: `^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$`,
  'html-escaped': `&lt;div&gt;Hello &amp; welcome&lt;/div&gt;`
};

export default function UniversalCodeFormatter() {
  const [language, setLanguage] = useState<CodeLanguage>('auto');
  const [action, setAction] = useState<CodeAction>('format');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [validationResult, setValidationResult] = useState<ValidationResult>({
    status: 'idle',
    message: ''
  });
  const [copied, setCopied] = useState(false);

  const detectCodeLanguage = (text: string): CodeLanguage | null => {
    const trimmed = text.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        JSON.parse(trimmed);
        return 'json';
      } catch {
      }
    }

    if (trimmed.includes('<!DOCTYPE') || trimmed.includes('<html') ||
        (trimmed.includes('<') && trimmed.includes('>'))) {
      return 'html';
    }

    if (trimmed.includes('&lt;') || trimmed.includes('&gt;') || trimmed.includes('&amp;')) {
      return 'html-escaped';
    }

    if ((trimmed.includes('{') && trimmed.includes('}')) &&
        (trimmed.includes(':') && (trimmed.match(/\./g) || trimmed.match(/#/g)))) {
      return 'css';
    }

    if (trimmed.includes('function') || trimmed.includes('const ') ||
        trimmed.includes('let ') || trimmed.includes('=>') ||
        trimmed.includes('import ') || trimmed.includes('export ')) {
      return 'javascript';
    }

    if ((trimmed.includes('##') || trimmed.includes('**') ||
         trimmed.includes('- ') || trimmed.match(/\[.*\]\(.*\)/)) &&
        !trimmed.includes('<')) {
      return 'markdown';
    }

    if (trimmed.includes('%') && (trimmed.includes('http') || trimmed.includes('?'))) {
      return 'url';
    }

    return null;
  };

  const formatJson = (text: string): string => {
    const parsed = JSON.parse(text);
    return JSON.stringify(parsed, null, 2);
  };

  const minifyJson = (text: string): string => {
    const parsed = JSON.parse(text);
    return JSON.stringify(parsed);
  };

  const validateJson = (text: string): ValidationResult => {
    try {
      JSON.parse(text);
      return { status: 'valid', message: 'Valid JSON' };
    } catch (e: any) {
      return { status: 'error', message: `Invalid JSON: ${e.message}` };
    }
  };

  const formatHtml = (text: string): string => {
    let formatted = text;
    let indent = 0;
    const lines: string[] = [];

    const tags = formatted.match(/<[^>]+>/g) || [];
    let position = 0;

    for (const tag of tags) {
      const tagStart = formatted.indexOf(tag, position);

      if (tagStart > position) {
        const textBefore = formatted.substring(position, tagStart).trim();
        if (textBefore) {
          lines.push('  '.repeat(indent) + textBefore);
        }
      }

      const isClosing = tag.startsWith('</');
      const isSelfClosing = tag.endsWith('/>') ||
        ['<br>', '<hr>', '<img', '<input', '<meta', '<link'].some(t => tag.startsWith(t));

      if (isClosing) {
        indent = Math.max(0, indent - 1);
      }

      lines.push('  '.repeat(indent) + tag);

      if (!isClosing && !isSelfClosing) {
        indent++;
      }

      position = tagStart + tag.length;
    }

    if (position < formatted.length) {
      const textAfter = formatted.substring(position).trim();
      if (textAfter) {
        lines.push('  '.repeat(indent) + textAfter);
      }
    }

    return lines.join('\n');
  };

  const minifyHtml = (text: string): string => {
    return text
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim();
  };

  const formatCss = (text: string): string => {
    let formatted = text.replace(/\s*{\s*/g, ' {\n  ');
    formatted = formatted.replace(/\s*}\s*/g, '\n}\n\n');
    formatted = formatted.replace(/\s*;\s*/g, ';\n  ');
    formatted = formatted.replace(/\s*,\s*/g, ', ');
    formatted = formatted.trim();
    return formatted;
  };

  const minifyCss = (text: string): string => {
    return text
      .replace(/\s*{\s*/g, '{')
      .replace(/\s*}\s*/g, '}')
      .replace(/\s*;\s*/g, ';')
      .replace(/\s*:\s*/g, ':')
      .replace(/\s*,\s*/g, ',')
      .replace(/\n/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  };

  const formatJs = (text: string): string => {
    let formatted = text;
    formatted = formatted.replace(/;/g, ';\n');
    formatted = formatted.replace(/{/g, ' {\n  ');
    formatted = formatted.replace(/}/g, '\n}');
    formatted = formatted.replace(/,/g, ',\n  ');

    const lines = formatted.split('\n');
    let indent = 0;
    const indentedLines = lines.map(line => {
      const trimmed = line.trim();
      if (!trimmed) return '';

      if (trimmed.startsWith('}')) {
        indent = Math.max(0, indent - 1);
      }

      const indented = '  '.repeat(indent) + trimmed;

      if (trimmed.endsWith('{')) {
        indent++;
      }

      return indented;
    });

    return indentedLines.filter(l => l).join('\n');
  };

  const minifyJs = (text: string): string => {
    return text
      .replace(/\s*([{};,()=+\-*/<>!&|])\s*/g, '$1')
      .replace(/\n/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  };

  const validateJsSyntax = (text: string): ValidationResult => {
    try {
      new Function(text);
      return { status: 'valid', message: 'Valid JavaScript syntax' };
    } catch (e: any) {
      return { status: 'error', message: `JavaScript syntax error: ${e.message}` };
    }
  };

  const markdownToHtml = (text: string): string => {
    let html = text;

    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

    html = html.replace(/^\- (.+)$/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

    html = html.replace(/^\d+\. (.+)$/gim, '<li>$1</li>');

    const lines = html.split('\n');
    const result: string[] = [];
    let inList = false;

    for (const line of lines) {
      if (line.trim().startsWith('<li>')) {
        if (!inList) {
          result.push('<ul>');
          inList = true;
        }
        result.push('  ' + line.trim());
      } else {
        if (inList) {
          result.push('</ul>');
          inList = false;
        }
        if (line.trim() && !line.includes('<h') && !line.includes('<a') && !line.includes('<strong') && !line.includes('<em')) {
          result.push('<p>' + line.trim() + '</p>');
        } else if (line.trim()) {
          result.push(line.trim());
        }
      }
    }

    if (inList) {
      result.push('</ul>');
    }

    return result.join('\n');
  };

  const htmlToMarkdown = (text: string): string => {
    let md = text;

    md = md.replace(/<h1>(.*?)<\/h1>/gi, '# $1\n');
    md = md.replace(/<h2>(.*?)<\/h2>/gi, '## $1\n');
    md = md.replace(/<h3>(.*?)<\/h3>/gi, '### $1\n');
    md = md.replace(/<h4>(.*?)<\/h4>/gi, '#### $1\n');
    md = md.replace(/<h5>(.*?)<\/h5>/gi, '##### $1\n');
    md = md.replace(/<h6>(.*?)<\/h6>/gi, '###### $1\n');

    md = md.replace(/<strong>(.*?)<\/strong>/gi, '**$1**');
    md = md.replace(/<b>(.*?)<\/b>/gi, '**$1**');
    md = md.replace(/<em>(.*?)<\/em>/gi, '*$1*');
    md = md.replace(/<i>(.*?)<\/i>/gi, '*$1*');

    md = md.replace(/<a\s+href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gi, '[$2]($1)');

    md = md.replace(/<li>(.*?)<\/li>/gi, '- $1');
    md = md.replace(/<\/?ul>/gi, '');
    md = md.replace(/<\/?ol>/gi, '');

    md = md.replace(/<p>(.*?)<\/p>/gi, '$1\n\n');
    md = md.replace(/<br\s*\/?>/gi, '\n');

    md = md.replace(/<[^>]+>/g, '');

    return md.trim();
  };

  const escapeHtml = (text: string): string => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  };

  const unescapeHtml = (text: string): string => {
    const div = document.createElement('div');
    div.innerHTML = text;
    return div.textContent || '';
  };

  const encodeUrl = (text: string): string => {
    return encodeURIComponent(text);
  };

  const decodeUrl = (text: string): string => {
    try {
      return decodeURIComponent(text);
    } catch (e) {
      throw new Error('Invalid URL encoding');
    }
  };

  const validateRegex = (text: string): ValidationResult => {
    try {
      new RegExp(text);
      return { status: 'valid', message: 'Valid regex pattern' };
    } catch (e: any) {
      return { status: 'error', message: `Invalid regex: ${e.message}` };
    }
  };

  const handleRunTool = () => {
    if (!input.trim()) {
      setValidationResult({ status: 'error', message: 'Please enter code to process' });
      return;
    }

    try {
      let detectedLang = language;
      if (language === 'auto') {
        detectedLang = detectCodeLanguage(input) || 'javascript';
      }

      let result = '';
      let status: ValidationResult = { status: 'valid', message: 'Success' };

      switch (action) {
        case 'format':
          switch (detectedLang) {
            case 'json':
              result = formatJson(input);
              status.message = 'JSON formatted successfully';
              break;
            case 'html':
            case 'html-escaped':
              result = formatHtml(input);
              status.message = 'HTML formatted successfully';
              break;
            case 'css':
              result = formatCss(input);
              status.message = 'CSS formatted successfully';
              break;
            case 'javascript':
              result = formatJs(input);
              status.message = 'JavaScript formatted successfully';
              break;
            default:
              result = input;
              status = { status: 'warning', message: 'Format not fully supported for this language' };
          }
          break;

        case 'minify':
          switch (detectedLang) {
            case 'json':
              result = minifyJson(input);
              status.message = 'JSON minified successfully';
              break;
            case 'html':
            case 'html-escaped':
              result = minifyHtml(input);
              status.message = 'HTML minified successfully';
              break;
            case 'css':
              result = minifyCss(input);
              status.message = 'CSS minified successfully';
              break;
            case 'javascript':
              result = minifyJs(input);
              status.message = 'JavaScript minified successfully (basic)';
              break;
            default:
              result = input;
              status = { status: 'warning', message: 'Minify not supported for this language' };
          }
          break;

        case 'validate':
          switch (detectedLang) {
            case 'json':
              status = validateJson(input);
              result = input;
              break;
            case 'javascript':
              status = validateJsSyntax(input);
              result = input;
              break;
            case 'regex':
              status = validateRegex(input);
              result = input;
              break;
            default:
              result = input;
              status = { status: 'warning', message: 'Deep validation is limited in the browser-only version' };
          }
          break;

        case 'markdown-to-html':
          if (detectedLang === 'markdown' || language === 'markdown') {
            result = markdownToHtml(input);
            status.message = 'Markdown converted to HTML';
          } else {
            status = { status: 'error', message: 'Markdown to HTML works only with Markdown input' };
            result = '';
          }
          break;

        case 'html-to-markdown':
          if (detectedLang === 'html' || language === 'html') {
            result = htmlToMarkdown(input);
            status.message = 'HTML converted to Markdown';
          } else {
            status = { status: 'error', message: 'HTML to Markdown works only with HTML input' };
            result = '';
          }
          break;

        case 'escape-html':
          result = escapeHtml(input);
          status.message = 'HTML escaped successfully';
          break;

        case 'unescape-html':
          result = unescapeHtml(input);
          status.message = 'HTML unescaped successfully';
          break;

        case 'url-encode':
          result = encodeUrl(input);
          status.message = 'URL encoded successfully';
          break;

        case 'url-decode':
          result = decodeUrl(input);
          status.message = 'URL decoded successfully';
          break;

        default:
          result = input;
          status = { status: 'warning', message: 'Action not recognized' };
      }

      setOutput(result);
      setValidationResult(status);
    } catch (e: any) {
      setValidationResult({ status: 'error', message: `Error: ${e.message}` });
      setOutput('');
    }
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setValidationResult({ status: 'idle', message: '' });
  };

  const handleLoadExample = () => {
    const lang = language === 'auto' ? 'json' : language;
    setInput(EXAMPLES[lang as keyof typeof EXAMPLES] || EXAMPLES.json);
    setValidationResult({ status: 'idle', message: '' });
  };

  const handleSwap = () => {
    if (output) {
      const temp = input;
      setInput(output);
      setOutput(temp);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const extensions: Record<string, string> = {
      html: 'html',
      css: 'css',
      javascript: 'js',
      json: 'json',
      markdown: 'md',
      url: 'txt',
      regex: 'txt',
      'html-escaped': 'txt'
    };

    let detectedLang = language;
    if (language === 'auto') {
      detectedLang = detectCodeLanguage(output) || 'javascript';
    }

    const ext = extensions[detectedLang] || 'txt';
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `formatted.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4">
            <Code2 className="w-8 h-8 text-brand-orange" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Universal Code Formatter
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Format, minify, validate, and transform HTML, CSS, JavaScript, JSON, Markdown, and encoded strings instantly in your browser.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Input</h2>
              <div className="flex gap-2">
                <Select value={language} onValueChange={(v) => setLanguage(v as CodeLanguage)}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">Auto Detect</SelectItem>
                    <SelectItem value="html">HTML</SelectItem>
                    <SelectItem value="css">CSS</SelectItem>
                    <SelectItem value="javascript">JavaScript</SelectItem>
                    <SelectItem value="json">JSON</SelectItem>
                    <SelectItem value="markdown">Markdown</SelectItem>
                    <SelectItem value="url">URL</SelectItem>
                    <SelectItem value="html-escaped">HTML Escaped</SelectItem>
                    <SelectItem value="regex">Regex</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mb-4">
              <Label className="text-sm text-gray-700 mb-2 block">Action</Label>
              <Select value={action} onValueChange={(v) => setAction(v as CodeAction)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="format">Format</SelectItem>
                  <SelectItem value="minify">Minify</SelectItem>
                  <SelectItem value="validate">Validate</SelectItem>
                  <SelectItem value="markdown-to-html">Markdown to HTML</SelectItem>
                  <SelectItem value="html-to-markdown">HTML to Markdown</SelectItem>
                  <SelectItem value="escape-html">Escape HTML</SelectItem>
                  <SelectItem value="unescape-html">Unescape HTML</SelectItem>
                  <SelectItem value="url-encode">URL Encode</SelectItem>
                  <SelectItem value="url-decode">URL Decode</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your code here..."
              className="min-h-[300px] font-mono text-sm resize-none"
            />

            <div className="mt-3 text-xs text-gray-600 flex gap-4">
              <span>{input.length} characters</span>
              <span>{input.split('\n').length} lines</span>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <Button onClick={handleLoadExample} variant="outline" size="sm">
                <Sparkles className="w-4 h-4 mr-1" />
                Example
              </Button>
              <Button onClick={handleSwap} variant="outline" size="sm">
                <ArrowLeftRight className="w-4 h-4 mr-1" />
                Swap
              </Button>
              <Button onClick={handleClear} variant="outline" size="sm" className="col-span-2">
                Clear
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Output</h2>
            </div>

            <Textarea
              value={output}
              readOnly
              placeholder="Processed code will appear here..."
              className="min-h-[300px] font-mono text-sm resize-none bg-gray-50"
            />

            <div className="mt-3 text-xs text-gray-600 flex gap-4">
              <span>{output.length} characters</span>
              <span>{output.split('\n').length} lines</span>
            </div>

            <div className="flex gap-2 mt-4">
              <Button onClick={handleRunTool} className="flex-1">
                Run Tool
              </Button>
              <Button onClick={handleCopy} variant="outline" size="sm" disabled={!output}>
                <Copy className="w-4 h-4 mr-1" />
                {copied ? 'Copied!' : 'Copy'}
              </Button>
              <Button onClick={handleDownload} variant="outline" size="sm" disabled={!output}>
                <Download className="w-4 h-4 mr-1" />
                Download
              </Button>
            </div>

            {validationResult.status !== 'idle' && (
              <div className={`mt-4 p-3 rounded-lg flex items-start gap-2 ${
                validationResult.status === 'valid' ? 'bg-green-50 border border-green-200' :
                validationResult.status === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
                'bg-red-50 border border-red-200'
              }`}>
                {validationResult.status === 'valid' ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                    validationResult.status === 'warning' ? 'text-yellow-600' : 'text-red-600'
                  }`} />
                )}
                <div className="flex-1">
                  <p className={`text-sm font-medium ${
                    validationResult.status === 'valid' ? 'text-green-900' :
                    validationResult.status === 'warning' ? 'text-yellow-900' :
                    'text-red-900'
                  }`}>
                    {validationResult.message}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>No login required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-blue-600">✓</span>
            <span>Runs in your browser</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-blue-600">✓</span>
            <span>Supports HTML, CSS, JavaScript, JSON, Markdown, and more</span>
          </div>
        </div>
      </div>
    </div>
  );
}
