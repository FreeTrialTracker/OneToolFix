'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Copy,
  Download,
  Database,
  CircleCheck as CheckCircle2,
  CircleAlert as AlertCircle,
  ArrowLeftRight,
  Sparkles
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type DataFormat = 'json' | 'csv' | 'xml' | 'yaml' | 'auto';
type ValidationStatus = 'idle' | 'valid' | 'error' | 'warning';

interface ValidationResult {
  status: ValidationStatus;
  message: string;
}

const EXAMPLES = {
  json: `[
  {
    "name": "Alice",
    "email": "alice@example.com",
    "country": "Thailand"
  },
  {
    "name": "Bob",
    "email": "bob@example.com",
    "country": "Singapore"
  }
]`,
  csv: `name,email,country
Alice,alice@example.com,Thailand
Bob,bob@example.com,Singapore`,
  yaml: `- name: Alice
  email: alice@example.com
  country: Thailand
- name: Bob
  email: bob@example.com
  country: Singapore`,
  xml: `<users>
  <user>
    <name>Alice</name>
    <email>alice@example.com</email>
    <country>Thailand</country>
  </user>
  <user>
    <name>Bob</name>
    <email>bob@example.com</email>
    <country>Singapore</country>
  </user>
</users>`
};

export default function UniversalDataConverter() {
  const [inputFormat, setInputFormat] = useState<DataFormat>('auto');
  const [outputFormat, setOutputFormat] = useState<DataFormat>('json');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [validationResult, setValidationResult] = useState<ValidationResult>({
    status: 'idle',
    message: ''
  });
  const [copied, setCopied] = useState(false);

  // Format detection
  const detectFormat = (text: string): DataFormat | null => {
    const trimmed = text.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        JSON.parse(trimmed);
        return 'json';
      } catch {
        return null;
      }
    }

    if (trimmed.startsWith('<')) {
      return 'xml';
    }

    const lines = trimmed.split('\n');
    if (lines.length > 1 && lines[0].includes(',')) {
      return 'csv';
    }

    if (trimmed.includes(':') && (trimmed.includes('\n  ') || trimmed.startsWith('- '))) {
      return 'yaml';
    }

    return null;
  };

  // Validation functions
  const validateJson = (text: string): ValidationResult => {
    try {
      JSON.parse(text);
      return { status: 'valid', message: 'Valid JSON' };
    } catch (e: any) {
      return { status: 'error', message: `Invalid JSON: ${e.message}` };
    }
  };

  const validateCsv = (text: string): ValidationResult => {
    const lines = text.trim().split('\n');
    if (lines.length < 2) {
      return { status: 'error', message: 'CSV requires at least a header row and one data row' };
    }

    const headerCount = lines[0].split(',').length;
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').length;
      if (cols !== headerCount) {
        return { status: 'error', message: `Inconsistent number of columns on row ${i + 1}` };
      }
    }

    return { status: 'valid', message: 'Valid CSV' };
  };

  const validateXml = (text: string): ValidationResult => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'text/xml');
      const parseError = doc.querySelector('parsererror');
      if (parseError) {
        return { status: 'error', message: 'Invalid XML: Parse error detected' };
      }
      return { status: 'valid', message: 'Valid XML' };
    } catch (e: any) {
      return { status: 'error', message: `Invalid XML: ${e.message}` };
    }
  };

  const validateYaml = (text: string): ValidationResult => {
    if (!text.trim()) {
      return { status: 'error', message: 'Empty YAML input' };
    }

    try {
      parseYaml(text);
      return { status: 'valid', message: 'Valid YAML' };
    } catch (e: any) {
      return { status: 'error', message: `Invalid YAML: ${e.message}` };
    }
  };

  // Simple YAML parser for basic structures
  const parseYaml = (text: string): any => {
    const lines = text.trim().split('\n');
    const result: any[] = [];
    let currentObj: any = null;
    let lastIndent = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const indent = line.search(/\S/);

      if (line.trim().startsWith('- ')) {
        if (currentObj) result.push(currentObj);
        currentObj = {};
        const keyValue = line.trim().substring(2);
        if (keyValue.includes(':')) {
          const [key, ...valueParts] = keyValue.split(':');
          currentObj[key.trim()] = valueParts.join(':').trim();
        }
        lastIndent = indent;
      } else if (line.trim().includes(':')) {
        const [key, ...valueParts] = line.trim().split(':');
        const value = valueParts.join(':').trim();
        if (currentObj) {
          currentObj[key.trim()] = value;
        } else {
          currentObj = { [key.trim()]: value };
        }
      }
    }

    if (currentObj) result.push(currentObj);
    return result.length === 1 && !text.startsWith('-') ? currentObj : result;
  };

  // Conversion functions
  const jsonToCsv = (jsonData: any): string => {
    let data = jsonData;
    if (typeof data === 'string') {
      data = JSON.parse(data);
    }

    if (!Array.isArray(data)) {
      throw new Error('CSV conversion requires an array of objects');
    }

    if (data.length === 0) {
      return '';
    }

    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];

    for (const row of data) {
      const values = headers.map(header => {
        const val = row[header];
        if (val === null || val === undefined) return '';
        const str = String(val);
        return str.includes(',') || str.includes('"') ? `"${str.replace(/"/g, '""')}"` : str;
      });
      csvRows.push(values.join(','));
    }

    return csvRows.join('\n');
  };

  const csvToJson = (csvText: string): string => {
    const lines = csvText.trim().split('\n');
    if (lines.length < 2) {
      throw new Error('CSV requires at least a header row and one data row');
    }

    const headers = lines[0].split(',').map(h => h.trim());
    const result = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const obj: any = {};
      headers.forEach((header, index) => {
        obj[header] = values[index] || '';
      });
      result.push(obj);
    }

    return JSON.stringify(result, null, 2);
  };

  const jsonToXml = (jsonData: any, rootName: string = 'root'): string => {
    let data = jsonData;
    if (typeof data === 'string') {
      data = JSON.parse(data);
    }

    const buildXml = (obj: any, name: string): string => {
      if (Array.isArray(obj)) {
        return obj.map(item => buildXml(item, 'item')).join('\n  ');
      }

      if (typeof obj === 'object' && obj !== null) {
        const inner = Object.entries(obj)
          .map(([key, value]) => {
            if (typeof value === 'object') {
              return `    <${key}>${typeof value === 'string' ? value : buildXml(value, key).trim()}</${key}>`;
            }
            return `    <${key}>${value}</${key}>`;
          })
          .join('\n');
        return `<${name}>\n${inner}\n  </${name}>`;
      }

      return `<${name}>${obj}</${name}>`;
    };

    if (Array.isArray(data)) {
      const items = data.map(item => buildXml(item, 'item')).join('\n  ');
      return `<${rootName}>\n  ${items}\n</${rootName}>`;
    }

    return buildXml(data, rootName);
  };

  const xmlToJson = (xmlText: string): string => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'text/xml');

    const parseNode = (node: Element): any => {
      if (node.children.length === 0) {
        return node.textContent;
      }

      const result: any = {};
      for (const child of Array.from(node.children)) {
        const key = child.tagName;
        const value = parseNode(child);

        if (result[key]) {
          if (!Array.isArray(result[key])) {
            result[key] = [result[key]];
          }
          result[key].push(value);
        } else {
          result[key] = value;
        }
      }

      return result;
    };

    const root = doc.documentElement;
    const result = parseNode(root);

    if (result.item && Array.isArray(result.item)) {
      return JSON.stringify(result.item, null, 2);
    }

    return JSON.stringify(result, null, 2);
  };

  const jsonToYaml = (jsonData: any): string => {
    let data = jsonData;
    if (typeof data === 'string') {
      data = JSON.parse(data);
    }

    const buildYaml = (obj: any, indent: number = 0): string => {
      const spaces = '  '.repeat(indent);

      if (Array.isArray(obj)) {
        return obj.map(item => {
          if (typeof item === 'object' && item !== null) {
            const keys = Object.keys(item);
            const first = `${spaces}- ${keys[0]}: ${item[keys[0]]}`;
            const rest = keys.slice(1).map(key => `${spaces}  ${key}: ${item[key]}`).join('\n');
            return rest ? `${first}\n${rest}` : first;
          }
          return `${spaces}- ${item}`;
        }).join('\n');
      }

      if (typeof obj === 'object' && obj !== null) {
        return Object.entries(obj)
          .map(([key, value]) => {
            if (typeof value === 'object') {
              return `${spaces}${key}:\n${buildYaml(value, indent + 1)}`;
            }
            return `${spaces}${key}: ${value}`;
          })
          .join('\n');
      }

      return `${spaces}${obj}`;
    };

    return buildYaml(data);
  };

  const yamlToJson = (yamlText: string): string => {
    const data = parseYaml(yamlText);
    return JSON.stringify(data, null, 2);
  };

  // Main conversion logic
  const handleConvert = () => {
    if (!input.trim()) {
      setValidationResult({ status: 'error', message: 'Please enter data to convert' });
      return;
    }

    try {
      let sourceFormat = inputFormat;
      if (inputFormat === 'auto') {
        sourceFormat = detectFormat(input) || 'json';
      }

      let intermediateData: any;

      // Convert to JSON first if needed
      switch (sourceFormat) {
        case 'json':
          intermediateData = JSON.parse(input);
          break;
        case 'csv':
          intermediateData = JSON.parse(csvToJson(input));
          break;
        case 'xml':
          intermediateData = JSON.parse(xmlToJson(input));
          break;
        case 'yaml':
          intermediateData = JSON.parse(yamlToJson(input));
          break;
        default:
          throw new Error('Unsupported input format');
      }

      // Convert from JSON to target format
      let result: string;
      switch (outputFormat) {
        case 'json':
          result = JSON.stringify(intermediateData, null, 2);
          break;
        case 'csv':
          result = jsonToCsv(intermediateData);
          break;
        case 'xml':
          result = jsonToXml(intermediateData, 'data');
          break;
        case 'yaml':
          result = jsonToYaml(intermediateData);
          break;
        default:
          throw new Error('Unsupported output format');
      }

      setOutput(result);
      setValidationResult({ status: 'valid', message: 'Conversion successful' });
    } catch (e: any) {
      setValidationResult({ status: 'error', message: `Conversion failed: ${e.message}` });
      setOutput('');
    }
  };

  const handleValidate = () => {
    if (!input.trim()) {
      setValidationResult({ status: 'error', message: 'No input to validate' });
      return;
    }

    let format = inputFormat;
    if (inputFormat === 'auto') {
      format = detectFormat(input) || 'json';
    }

    let result: ValidationResult;
    switch (format) {
      case 'json':
        result = validateJson(input);
        break;
      case 'csv':
        result = validateCsv(input);
        break;
      case 'xml':
        result = validateXml(input);
        break;
      case 'yaml':
        result = validateYaml(input);
        break;
      default:
        result = { status: 'error', message: 'Unknown format' };
    }

    setValidationResult(result);
  };

  const handleFormat = () => {
    if (!input.trim()) return;

    try {
      let format = inputFormat;
      if (inputFormat === 'auto') {
        format = detectFormat(input) || 'json';
      }

      let formatted: string;
      switch (format) {
        case 'json':
          formatted = JSON.stringify(JSON.parse(input), null, 2);
          break;
        case 'xml':
          const parser = new DOMParser();
          const doc = parser.parseFromString(input, 'text/xml');
          const serializer = new XMLSerializer();
          formatted = serializer.serializeToString(doc);
          break;
        case 'yaml':
          const yamlData = parseYaml(input);
          formatted = jsonToYaml(yamlData);
          break;
        case 'csv':
          formatted = input;
          break;
        default:
          formatted = input;
      }

      setInput(formatted);
      setValidationResult({ status: 'valid', message: 'Formatted successfully' });
    } catch (e: any) {
      setValidationResult({ status: 'error', message: `Format failed: ${e.message}` });
    }
  };

  const handleMinify = () => {
    if (!input.trim()) return;

    try {
      let format = inputFormat;
      if (inputFormat === 'auto') {
        format = detectFormat(input) || 'json';
      }

      if (format === 'json') {
        const minified = JSON.stringify(JSON.parse(input));
        setInput(minified);
        setValidationResult({ status: 'valid', message: 'Minified successfully' });
      } else {
        setValidationResult({ status: 'warning', message: 'Minify only supported for JSON' });
      }
    } catch (e: any) {
      setValidationResult({ status: 'error', message: `Minify failed: ${e.message}` });
    }
  };

  const handleSwap = () => {
    if (outputFormat === 'auto') return;

    const tempFormat = inputFormat === 'auto' ? 'json' : inputFormat;
    setInputFormat(outputFormat);
    setOutputFormat(tempFormat);

    if (output) {
      setInput(output);
      setOutput('');
    }
  };

  const handleLoadExample = () => {
    const format = inputFormat === 'auto' ? 'json' : inputFormat;
    setInput(EXAMPLES[format as keyof typeof EXAMPLES] || EXAMPLES.json);
    setValidationResult({ status: 'idle', message: '' });
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setValidationResult({ status: 'idle', message: '' });
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const extensions = { json: 'json', csv: 'csv', xml: 'xml', yaml: 'yaml' };
    const ext = extensions[outputFormat as keyof typeof extensions] || 'txt';
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `converted.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4">
            <Database className="w-8 h-8 text-brand-orange" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Universal Data Converter
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Convert, validate, format, and transform JSON, CSV, XML, and YAML data instantly in your browser.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Input</h2>
              <div className="flex gap-2">
                <Select value={inputFormat} onValueChange={(v) => setInputFormat(v as DataFormat)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">Auto Detect</SelectItem>
                    <SelectItem value="json">JSON</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                    <SelectItem value="xml">XML</SelectItem>
                    <SelectItem value="yaml">YAML</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your data here..."
              className="min-h-[300px] font-mono text-sm resize-none"
            />

            <div className="mt-3 text-xs text-gray-600 flex gap-4">
              <span>{input.length} characters</span>
              <span>{input.split('\n').length} lines</span>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <Button onClick={handleValidate} variant="outline" size="sm">
                Validate
              </Button>
              <Button onClick={handleFormat} variant="outline" size="sm">
                Format
              </Button>
              <Button onClick={handleMinify} variant="outline" size="sm">
                Minify
              </Button>
              <Button onClick={handleSwap} variant="outline" size="sm">
                <ArrowLeftRight className="w-4 h-4 mr-1" />
                Swap
              </Button>
              <Button onClick={handleLoadExample} variant="outline" size="sm">
                <Sparkles className="w-4 h-4 mr-1" />
                Example
              </Button>
              <Button onClick={handleClear} variant="outline" size="sm">
                Clear
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Output</h2>
              <div className="flex gap-2">
                <Select value={outputFormat} onValueChange={(v) => setOutputFormat(v as DataFormat)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="json">JSON</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                    <SelectItem value="xml">XML</SelectItem>
                    <SelectItem value="yaml">YAML</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Textarea
              value={output}
              readOnly
              placeholder="Converted data will appear here..."
              className="min-h-[300px] font-mono text-sm resize-none bg-gray-50"
            />

            <div className="mt-3 text-xs text-gray-600 flex gap-4">
              <span>{output.length} characters</span>
              <span>{output.split('\n').length} lines</span>
            </div>

            <div className="flex gap-2 mt-4">
              <Button onClick={handleConvert} className="flex-1">
                Convert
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
            <CheckCircle2 className="w-4 h-4 text-brand-orange" />
            <span>No login required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-brand-orange">✓</span>
            <span>Runs in your browser</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-brand-orange">✓</span>
            <span>Supports JSON, CSV, XML, and YAML</span>
          </div>
        </div>
      </div>
    </div>
  );
}
