import RemoveMarkdownFormattingSEO from './RemoveMarkdownFormattingSEO';
import TextCaseConverterSEO from './TextCaseConverterSEO';
import RemoveExtraSpacesSEO from './RemoveExtraSpacesSEO';
import WordCounterSEO from './WordCounterSEO';
import AITextToolsSEO from './AITextToolsSEO';
import SEOToolsSEO from './SEOToolsSEO';

export function getToolSEOComponent(slug: string) {
  // AI Text Tools
  const aiTextTools = [
    'clean-ai-text',
    'remove-ai-formatting',
    'chatgpt-to-plain-text',
    'fix-ai-spacing',
    'ai-paragraph-cleaner',
    'ai-bullet-point-fixer',
    'ai-essay-formatter',
    'ai-markdown-remover',
    'ai-text-humanizer',
    'ai-line-break-fixer',
    'ai-copy-cleaner',
    'ai-text-simplifier'
  ];

  // SEO Tools
  const seoTools = [
    'meta-tag-generator',
    'meta-description-generator',
    'title-tag-generator',
    'title-tag-length-checker',
    'meta-description-length-checker',
    'serp-preview-tool',
    'url-slug-generator',
    'open-graph-tag-preview',
    'robots-meta-tag-generator',
    'canonical-tag-generator',
    'redirect-rule-generator',
    'sitemap-xml-helper'
  ];

  if (aiTextTools.includes(slug)) {
    return () => <AITextToolsSEO slug={slug} />;
  }

  if (seoTools.includes(slug)) {
    return () => <SEOToolsSEO slug={slug} />;
  }

  const seoComponents: Record<string, React.ComponentType> = {
    'remove-markdown-formatting': RemoveMarkdownFormattingSEO,
    'text-case-converter': TextCaseConverterSEO,
    'remove-extra-spaces': RemoveExtraSpacesSEO,
    'word-counter': WordCounterSEO,
    'character-counter': WordCounterSEO,
  };

  return seoComponents[slug] || null;
}

export {
  RemoveMarkdownFormattingSEO,
  TextCaseConverterSEO,
  RemoveExtraSpacesSEO,
  WordCounterSEO,
};
