import {ArrowUpRight} from 'lucide-react';
import {HOTMART_CHECKOUT_URL} from '../config/siteConfig';

interface CheckoutButtonProps {
  label: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  showArrow?: boolean;
  className?: string;
}

export function CheckoutButton({
  label,
  size = 'md',
  fullWidth = false,
  showArrow = true,
  className = '',
}: CheckoutButtonProps) {
  const sizeStyles = {
    sm: 'min-h-[40px] px-4 py-2 text-[13px]',
    md: 'min-h-[48px] px-7 py-3.5 text-[14px]',
    lg: 'min-h-[54px] px-8 py-4 text-[15px]',
  }[size];

  return (
    <a
      href={HOTMART_CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-sm bg-gold font-display font-bold tracking-[0.02em] text-[#0B0C0E] transition-colors duration-150 hover:bg-gold-hover active:bg-gold-muted whitespace-nowrap shrink-0 cursor-pointer ${sizeStyles} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <span>{label}</span>
      {showArrow && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </a>
  );
}
