import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface CardProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  icon?: ReactNode;
  actionLabel?: string;
  actionTo?: string;
}

export function Card({
  title,
  description,
  image,
  imageAlt,
  icon,
  actionLabel,
  actionTo,
}: CardProps) {
  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-slate-800 bg-slate-900 p-6 transition-colors hover:border-slate-700">
      {image && (
        <img
          src={image}
          alt={imageAlt ?? title}
          className="mb-4 h-40 w-full rounded-lg object-cover"
        />
      )}

      {!image && icon && (
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
          {icon}
        </div>
      )}

      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{description}</p>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-5 inline-flex text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300"
        >
          {actionLabel} →
        </Link>
      )}
    </article>
  );
}