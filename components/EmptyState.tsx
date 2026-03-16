import Link from 'next/link';
import { CircleAlert as AlertCircle } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
  secondaryActionText?: string;
  secondaryActionHref?: string;
}

export default function EmptyState({
  title,
  description,
  actionText,
  actionHref,
  secondaryActionText,
  secondaryActionHref,
}: EmptyStateProps) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
      <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{description}</p>
      <div className="flex gap-3 justify-center flex-wrap">
        {actionText && actionHref && (
          <Link
            href={actionHref}
            className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors"
          >
            {actionText}
          </Link>
        )}
        {secondaryActionText && secondaryActionHref && (
          <Link
            href={secondaryActionHref}
            className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-lg transition-colors"
          >
            {secondaryActionText}
          </Link>
        )}
      </div>
    </div>
  );
}
