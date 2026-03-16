import { getToolBySlug, getSmartRelatedTools } from '@/data/tools';

export interface ContextualLink {
  text: string;
  slug: string;
  context: string;
}

const contextPhrasesByCategory: Record<string, string[]> = {
  'text-tools': ['analyzing text', 'cleaning formatting', 'transforming text', 'editing content'],
  'data-tools': ['processing data', 'converting formats', 'validating data', 'formatting output'],
  'code-tools': ['formatting code', 'working with markup', 'encoding data', 'debugging'],
  'seo-tools': ['optimizing for search', 'improving metadata', 'auditing SEO', 'checking structure'],
  'web-tools': ['auditing web pages', 'checking server config', 'analyzing headers', 'verifying setup'],
  'ai-text-tools': ['cleaning AI content', 'removing AI formatting', 'processing AI output', 'fixing AI text'],
};

function getContextPhrase(sourceSlug: string, targetCategorySlug: string): string {
  const phrases = contextPhrasesByCategory[targetCategorySlug] || ['working with content'];
  const index = (sourceSlug.length + targetCategorySlug.length) % phrases.length;
  return phrases[index];
}

export function getContextualLinks(toolSlug: string): ContextualLink[] {
  const related = getSmartRelatedTools(toolSlug, 3);

  return related
    .filter(t => t.slug !== toolSlug)
    .map(t => ({
      text: t.name.toLowerCase(),
      slug: t.slug,
      context: getContextPhrase(toolSlug, t.categorySlug),
    }));
}

export function getInlineLinksForToolPage(toolSlug: string, currentToolName: string): string[] {
  const contextualLinks = getContextualLinks(toolSlug);
  if (contextualLinks.length === 0) return [];

  const suggestions: string[] = [];

  if (contextualLinks[0]) {
    const tool = getToolBySlug(contextualLinks[0].slug);
    if (tool) {
      suggestions.push(
        `When ${contextualLinks[0].context}, you may also want to use the <a href="/tools/${contextualLinks[0].slug}" class="text-brand-orange hover:underline font-medium">${tool.name}</a>.`
      );
    }
  }

  if (contextualLinks[1]) {
    const tool = getToolBySlug(contextualLinks[1].slug);
    if (tool) {
      suggestions.push(
        `For ${contextualLinks[1].context}, try the <a href="/tools/${contextualLinks[1].slug}" class="text-brand-orange hover:underline font-medium">${tool.name}</a>.`
      );
    }
  }

  return suggestions.slice(0, 2);
}

const blogTagMap: Record<string, { slug: string; title: string }[]> = {
  'json': [
    { slug: 'best-json-tools', title: 'Best JSON Tools' },
    { slug: 'best-developer-tools', title: 'Best Developer Tools' },
    { slug: 'best-api-testing-tools', title: 'Best API Testing Tools' },
  ],
  'developer': [
    { slug: 'best-developer-tools', title: 'Best Developer Tools' },
    { slug: 'best-code-debugging-tools', title: 'Best Code Debugging Tools' },
    { slug: 'best-web-development-tools', title: 'Best Web Development Tools' },
  ],
  'seo': [
    { slug: 'best-free-seo-tools', title: 'Best Free SEO Tools' },
    { slug: 'free-on-page-seo-tools', title: 'Free On-Page SEO Tools' },
    { slug: 'free-technical-seo-tools', title: 'Free Technical SEO Tools' },
  ],
  'ai': [
    { slug: 'best-ai-writing-tools', title: 'Best AI Writing Tools' },
    { slug: 'how-to-clean-ai-generated-text', title: 'How to Clean AI-Generated Text' },
  ],
  'markdown': [
    { slug: 'how-to-remove-markdown-formatting', title: 'How to Remove Markdown Formatting' },
    { slug: 'how-to-clean-ai-generated-text', title: 'How to Clean AI-Generated Text' },
    { slug: 'best-writing-tools', title: 'Best Writing Tools' },
  ],
  'writing': [
    { slug: 'best-writing-tools', title: 'Best Writing Tools' },
    { slug: 'free-online-tools-guide', title: 'Best Free Online Tools' },
  ],
  'writer': [
    { slug: 'best-writing-tools', title: 'Best Writing Tools' },
    { slug: 'best-grammar-checker-tools', title: 'Best Grammar Checker Tools' },
  ],
  'csv': [
    { slug: 'best-developer-tools', title: 'Best Developer Tools' },
    { slug: 'free-online-tools-guide', title: 'Best Free Online Tools' },
  ],
  'web': [
    { slug: 'best-web-development-tools', title: 'Best Web Development Tools' },
    { slug: 'best-developer-tools', title: 'Best Developer Tools' },
  ],
  'performance': [
    { slug: 'best-web-development-tools', title: 'Best Web Development Tools' },
    { slug: 'best-developer-tools', title: 'Best Developer Tools' },
  ],
  'schema': [
    { slug: 'best-free-seo-tools', title: 'Best Free SEO Tools' },
    { slug: 'free-technical-seo-tools', title: 'Free Technical SEO Tools' },
  ],
  'title-tag': [
    { slug: 'best-free-seo-tools', title: 'Best Free SEO Tools' },
    { slug: 'free-on-page-seo-tools', title: 'Free On-Page SEO Tools' },
  ],
  'keywords': [
    { slug: 'free-keyword-research-tools', title: 'Free Keyword Research Tools' },
    { slug: 'best-free-seo-tools', title: 'Best Free SEO Tools' },
  ],
  'authentication': [
    { slug: 'best-developer-tools', title: 'Best Developer Tools' },
    { slug: 'best-api-testing-tools', title: 'Best API Testing Tools' },
  ],
};

export function getRelatedBlogPosts(toolSlug: string): { slug: string; title: string }[] {
  const tool = getToolBySlug(toolSlug);
  if (!tool) return [];

  const seen = new Set<string>();
  const results: { slug: string; title: string }[] = [];

  for (const tag of tool.tags) {
    const posts = blogTagMap[tag] || [];
    for (const post of posts) {
      if (!seen.has(post.slug)) {
        seen.add(post.slug);
        results.push(post);
      }
      if (results.length >= 3) return results;
    }
  }

  return results;
}
