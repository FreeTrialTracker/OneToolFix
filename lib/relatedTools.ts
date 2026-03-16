import { tools, type Tool } from '@/data/tools';

const WEIGHT_TAG_OVERLAP = 3;
const WEIGHT_SAME_CATEGORY = 2;
const WEIGHT_SHARED_RELATED = 1;

function scoreRelatedness(source: Tool, candidate: Tool): number {
  if (source.slug === candidate.slug) return -1;

  let score = 0;

  const sourceTags = new Set(source.tags);
  let tagOverlap = 0;
  for (const tag of candidate.tags) {
    if (sourceTags.has(tag)) tagOverlap++;
  }
  score += tagOverlap * WEIGHT_TAG_OVERLAP;

  if (source.categorySlug === candidate.categorySlug) {
    score += WEIGHT_SAME_CATEGORY;
  }

  const sourceRelated = new Set(source.relatedTools);
  if (sourceRelated.has(candidate.slug)) {
    score += WEIGHT_SHARED_RELATED;
  }

  return score;
}

export function getRelatedByTags(slug: string, limit = 6): Tool[] {
  const source = tools.find(t => t.slug === slug);
  if (!source) return [];

  return tools
    .filter(t => t.slug !== slug)
    .map(t => ({ tool: t, score: scoreRelatedness(source, t) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ tool }) => tool);
}

export function getTopByTagCluster(tags: string[], excludeSlug?: string, limit = 6): Tool[] {
  const tagSet = new Set(tags);

  return tools
    .filter(t => t.slug !== excludeSlug)
    .map(t => {
      const overlap = t.tags.filter(tag => tagSet.has(tag)).length;
      return { tool: t, score: overlap };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ tool }) => tool);
}

export function getMoreLikeThis(slug: string, limit = 4): Tool[] {
  return getRelatedByTags(slug, limit);
}
