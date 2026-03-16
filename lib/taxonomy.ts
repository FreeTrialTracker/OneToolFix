import { tools, Tool } from '@/data/tools';
import { categories, Category, getCategoryBySlug } from '@/data/categories';
import { tags, Tag, getTagBySlug } from '@/data/tags';

export function getToolsByTag(tagSlug: string): Tool[] {
  return tools.filter(tool => tool.tags.includes(tagSlug));
}

export function getAllTagsUsedInTools(): string[] {
  const tagSet = new Set<string>();
  tools.forEach(tool => {
    tool.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}

export function getDefinedTags(): Tag[] {
  return tags;
}

export function getDefinedTagSlugs(): string[] {
  return tags.map(t => t.slug);
}

export function getToolTagsWithDefinitions(tool: Tool): { slug: string; tag?: Tag }[] {
  return tool.tags.map(slug => ({
    slug,
    tag: getTagBySlug(slug)
  }));
}

export function getRelatedTagsForTool(tool: Tool): Tag[] {
  const toolTagSlugs = new Set(tool.tags);
  const relatedSlugs = new Set<string>();
  tool.tags.forEach(tagSlug => {
    const tag = getTagBySlug(tagSlug);
    if (tag) {
      tag.relatedTags.forEach(related => {
        if (!toolTagSlugs.has(related)) {
          relatedSlugs.add(related);
        }
      });
    }
  });
  return Array.from(relatedSlugs)
    .map(slug => getTagBySlug(slug))
    .filter((t): t is Tag => t !== undefined);
}

export function getCategoryTagClusters(categorySlug: string): { subcluster: string; tagSlugs: string[] }[] {
  const categoryTools = tools.filter(t => t.categorySlug === categorySlug);
  const tagCounts: Record<string, number> = {};
  categoryTools.forEach(tool => {
    tool.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  const sortedTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([slug]) => slug);
  return [{ subcluster: 'Top Tags', tagSlugs: sortedTags }];
}

export function getSubclustersForCategory(categorySlug: string): string[] {
  const relevantTags = tags.filter(tag => tag.categorySlug === categorySlug && tag.subcluster);
  const subclusters = new Set<string>();
  relevantTags.forEach(tag => {
    if (tag.subcluster) subclusters.add(tag.subcluster);
  });
  return Array.from(subclusters);
}

export function getTagsGroupedBySubcluster(): Record<string, Tag[]> {
  const grouped: Record<string, Tag[]> = {};
  tags.forEach(tag => {
    if (tag.subcluster) {
      if (!grouped[tag.subcluster]) grouped[tag.subcluster] = [];
      grouped[tag.subcluster].push(tag);
    }
  });
  return grouped;
}

export interface TagWithCount extends Tag {
  toolCount: number;
}

export function getTagsWithToolCounts(): TagWithCount[] {
  return tags.map(tag => ({
    ...tag,
    toolCount: getToolsByTag(tag.slug).length
  })).filter(t => t.toolCount > 0);
}

export function getCategoryPrimaryTags(categorySlug: string): Tag[] {
  return tags.filter(tag => tag.categorySlug === categorySlug);
}

export function getRelatedCategoriesForTag(tagSlug: string): Category[] {
  const toolsWithTag = getToolsByTag(tagSlug);
  const categorySlugs = new Set(toolsWithTag.map(t => t.categorySlug));
  return Array.from(categorySlugs)
    .map(slug => getCategoryBySlug(slug))
    .filter((cat): cat is Category => cat !== undefined);
}
