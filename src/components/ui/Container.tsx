import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`w-[86%] max-w-[1680px] mx-auto ${className}`}>
      {children}
    </div>
  );
}
