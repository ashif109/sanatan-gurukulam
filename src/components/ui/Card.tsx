import React from 'react';

interface CardProps extends React.ComponentProps<'div'> {
  children?: React.ReactNode;
  className?: string;
  key?: React.Key;
}

export function Card({ className = '', children, ...props }: CardProps) {
  return (
    <div className={`bg-[var(--color-card-white)] rounded-2xl border border-[var(--color-border-light)] shadow-[0_4px_20px_rgba(0,0,0,0.06)] overflow-hidden ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className = '', children, ...props }: CardProps) {
  return (
    <div className={`px-6 py-4 border-b border-[var(--color-border-light)] ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardContent({ className = '', children, ...props }: CardProps) {
  return (
    <div className={`p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className = '', children, ...props }: CardProps) {
  return (
    <div className={`px-6 py-4 border-t border-[var(--color-border-light)] bg-transparent ${className}`} {...props}>
      {children}
    </div>
  );
}
