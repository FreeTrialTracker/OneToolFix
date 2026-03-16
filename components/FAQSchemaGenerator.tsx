'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, Check, Plus, Trash2 } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export default function FAQSchemaGenerator() {
  const [copied, setCopied] = useState(false);
  const [faqs, setFaqs] = useState<FAQItem[]>([
    { id: '1', question: '', answer: '' }
  ]);

  const addFAQ = () => {
    setFaqs([...faqs, { id: Date.now().toString(), question: '', answer: '' }]);
  };

  const removeFAQ = (id: string) => {
    if (faqs.length > 1) {
      setFaqs(faqs.filter(faq => faq.id !== id));
    }
  };

  const updateFAQ = (id: string, field: 'question' | 'answer', value: string) => {
    setFaqs(faqs.map(faq =>
      faq.id === id ? { ...faq, [field]: value } : faq
    ));
  };

  const generateSchema = () => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs
        .filter(faq => faq.question && faq.answer)
        .map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
    };

    return JSON.stringify(schema, null, 2);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`<script type="application/ld+json">\n${generateSchema()}\n</script>`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>FAQ Items</CardTitle>
          <CardDescription>Add your questions and answers to generate FAQ schema markup</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={faq.id} className="space-y-4 p-4 border rounded-lg relative">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">FAQ #{index + 1}</h3>
                {faqs.length > 1 && (
                  <Button
                    onClick={() => removeFAQ(faq.id)}
                    size="sm"
                    variant="ghost"
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <div>
                <Label htmlFor={`question-${faq.id}`}>Question</Label>
                <Input
                  id={`question-${faq.id}`}
                  value={faq.question}
                  onChange={(e) => updateFAQ(faq.id, 'question', e.target.value)}
                  placeholder="What is your question?"
                />
              </div>
              <div>
                <Label htmlFor={`answer-${faq.id}`}>Answer</Label>
                <Textarea
                  id={`answer-${faq.id}`}
                  value={faq.answer}
                  onChange={(e) => updateFAQ(faq.id, 'answer', e.target.value)}
                  placeholder="Provide a detailed answer..."
                  className="min-h-[100px]"
                />
              </div>
            </div>
          ))}
          <Button onClick={addFAQ} variant="outline" className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Another FAQ
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Generated FAQ Schema</CardTitle>
          <CardDescription>Copy this JSON-LD code and paste it in the &lt;head&gt; section of your HTML</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm max-h-[400px]">
              <code>{`<script type="application/ld+json">\n${generateSchema()}\n</script>`}</code>
            </pre>
            <Button
              onClick={handleCopy}
              size="sm"
              className="absolute top-2 right-2"
              variant="secondary"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
          <div className="text-sm text-muted-foreground space-y-2">
            <p><strong>Benefits of FAQ Schema:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>Displays Q&A directly in Google search results</li>
              <li>Increases visibility and click-through rates</li>
              <li>Helps users find answers faster</li>
              <li>Improves SEO and user experience</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
