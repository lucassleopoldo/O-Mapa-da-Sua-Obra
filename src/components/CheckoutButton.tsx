import {ArrowUpRight} from 'lucide-react';
import type {MouseEvent} from 'react';
import {HOTMART_CHECKOUT_URL, isLinkConfigured} from '../config/siteConfig';

interface CheckoutButtonProps {
  label: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  showArrow?: boolean;
  onUnconfiguredClick: () => void;
  className?: string;
}

export function CheckoutButton({
  label,
  size = 'md',
  fullWidth = false,
  showArrow = true,
  onUnconfiguredClick,
  className = '',
}: CheckoutButtonProps) {
  const configured = isLinkConfigured(HOTMART_CHECKOUT_URL);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!configured) {
      event.preventDefault();
      onUnconfiguredClick();
    }
  };

  const sizeStyles = {
    sm: 'min-h-[40px] px-4 py-2 text-[13px]',
    md: 'min-h-[48px] px-7 py-3.5 text-[14px]',
    lg: 'min-h-[54px] px-8 py-4 text-[15px]',
  }[size];

  return (
    <a
      href={configured ? HOTMART_CHECKOUT_URL : '#oferta'}
      target={configured ? '_blank' : undefined}
      rel={configured ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-sm bg-gold font-display font-bold tracking-[0.02em] text-[#0B0C0E] transition-colors duration-150 hover:bg-gold-hover active:bg-gold-muted whitespace-nowrap shrink-0 cursor-pointer ${sizeStyles} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <span>{label}</span>
      {showArrow && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </a>
  );
}
