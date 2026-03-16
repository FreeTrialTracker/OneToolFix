import Link from 'next/link';

interface InternalLink {
  href: string;
  text: string;
}

interface InternalLinksBlockProps {
  title: string;
  links: InternalLink[];
  columns?: 1 | 2 | 3;
}

export default function InternalLinksBlock({ title, links, columns = 2 }: InternalLinksBlockProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  };

  return (
    <div className="p-6 bg-white rounded-xl">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className={`grid ${gridCols[columns]} gap-4`}>
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="text-brand-orange hover:text-brand-orange-hover font-medium"
          >
            {link.text}
          </Link>
        ))}
      </div>
    </div>
  );
}
