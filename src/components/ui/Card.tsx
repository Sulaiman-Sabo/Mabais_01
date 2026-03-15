import { ReactNode } from "react";

type CardProps = {
  title?: string;
  children: ReactNode;
  className?: string;
};

export function Card({ title, children, className = "" }: CardProps) {
  return (
    <article className={`rounded-2xl border border-brand-100 bg-white p-6 shadow-soft ${className}`}>
      {title && <h3 className="mb-3 text-lg font-semibold text-ink-900">{title}</h3>}
      <div className="text-sm leading-6 text-ink-700">{children}</div>
    </article>
  );
}
