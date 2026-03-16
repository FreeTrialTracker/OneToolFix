import Link from 'next/link';
import { Calendar } from 'lucide-react';
import type { BlogPost } from '@/data/blog';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const date = new Date(post.publishedAt);
  const formattedDate = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all hover:border-gray-300 h-full flex flex-col">
        <div className="relative w-full h-48 overflow-hidden bg-gray-100 flex-shrink-0">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <h2 className="text-xl font-semibold mb-3 leading-tight hover:text-brand-orange transition-colors">
            {post.title}
          </h2>

          <p className="text-gray-700 text-sm mb-4 line-clamp-3 flex-1">
            {post.excerpt}
          </p>

          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{formattedDate}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
