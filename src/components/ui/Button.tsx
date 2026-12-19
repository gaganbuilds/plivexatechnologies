import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  className?: string;
}

export function PrimaryButton({
  children,
  className = '',
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={`inline-flex items-center justify-center rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[15px] font-semibold h-[48px] px-6 transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2 ${className}`}
    >
      {children}
    </a>
  );
}

export function OutlineButton({
  children,
  className = '',
  variant = 'light',
  ...props
}: ButtonLinkProps & { variant?: 'light' | 'dark' }) {
  const variantStyles =
    variant === 'dark'
      ? 'bg-black/40 text-white hover:bg-[#E32636] hover:border-[#E32636] hover:text-white'
      : 'bg-white text-[#E32636] hover:bg-[#C8192E] hover:border-[#C8192E] hover:text-white';

  return (
    <a
      {...props}
      className={`group inline-flex items-center justify-center gap-3 rounded-[8px] border border-[#E32636] text-[15px] font-semibold h-[48px] px-6 transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2 ${variantStyles} ${className}`}
    >
      {children}
    </a>
  );
}
