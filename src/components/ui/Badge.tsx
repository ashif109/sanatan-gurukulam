import React from 'react';

type BadgeVariant = 'live' | 'basic' | 'advanced' | 'default';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

export function Badge({ variant = 'default', className = '', children, ...props }: BadgeProps) {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider';
  
  const variants = {
    live: 'bg-red-600 text-white shadow-sm',
    basic: 'bg-[var(--color-gold-primary)] text-white shadow-sm',
    advanced: 'bg-[var(--color-dark-brown)] text-white shadow-sm',
    default: 'bg-gray-100 text-[var(--color-text-heading)]',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {variant === 'live' && <span className="w-1.5 h-1.5 mr-1.5 bg-white rounded-full animate-pulse" />}
      {children}
    </span>
  );
}
