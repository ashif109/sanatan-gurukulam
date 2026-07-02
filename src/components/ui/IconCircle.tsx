import React from 'react';

interface IconCircleProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'solid' | 'outline';
}

export function IconCircle({ icon, size = 'md', variant = 'solid', className = '', ...props }: IconCircleProps) {
  const sizes = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
  };

  const variants = {
    solid: 'bg-[var(--color-cream-bg)] text-[var(--color-gold-primary)]',
    outline: 'bg-white border border-[var(--color-gold-primary)] text-[var(--color-gold-primary)]',
  };

  return (
    <div
      className={`flex items-center justify-center rounded-full ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
    </div>
  );
}
