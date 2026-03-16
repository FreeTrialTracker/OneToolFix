import ToolCard from '@/components/ToolCard';
import SectionHeading from '@/components/SectionHeading';
import type { Tool } from '@/data/tools';

interface PopularToolsProps {
  tools: Tool[];
  title?: string;
  subtitle?: string;
}

export default function PopularTools({
  tools,
  title = 'Popular Tools',
  subtitle = 'Most used tools by our community'
}: PopularToolsProps) {
  const popularTools = tools.slice(0, 6);

  if (popularTools.length === 0) return null;

  return (
    <div>
      <SectionHeading title={title} subtitle={subtitle} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {popularTools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
