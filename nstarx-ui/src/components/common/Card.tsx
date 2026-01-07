import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  icon?: ReactNode;
}

export function Card({ children, className = '', title, icon }: CardProps) {
  return (
    <div className={`bg-neutral-light rounded-lg border border-border p-4 ${className}`}>
      {(title || icon) && (
        <div className="flex items-center gap-2 mb-3">
          {icon}
          {title && <h3 className="font-medium text-text-primary">{title}</h3>}
        </div>
      )}
      {children}
    </div>
  );
}
