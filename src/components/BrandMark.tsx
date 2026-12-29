import {useState} from 'react';
import {ASSETS, OFFER} from '../config/siteConfig';

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({compact = false}: BrandMarkProps) {
  const [logoError, setLogoError] = useState(false);
  const showCustomLogo = ASSETS.logoUrl.trim().length > 0 && !logoError;

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      {showCustomLogo ? (
        <img
          src={ASSETS.logoUrl}
          alt={`${OFFER.companyName} — ${OFFER.divisionName}`}
          referrerPolicy="no-referrer"
          onError={() => setLogoError(true)}
          className={compact ? 'h-8 w-auto object-contain' : 'h-9 w-auto object-contain'}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center rounded-sm border border-gold/50 bg-surface-elevated ${
            compact ? 'h-8 w-8' : 'h-9 w-9'
          }`}
        >
          <svg
            viewBox="0 0 36 36"
            className={compact ? 'h-5 w-5' : 'h-6 w-6'}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Geometric structural I-beam inspired LL mark */}
            <path d="M6 6H12V24H20V30H6V6Z" fill="#F4F5F7" />
            <path d="M18 6H24V24H30V30H18V19H21V12H18V6Z" fill="#D4A017" />
          </svg>
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight text-white whitespace-nowrap ${
            compact ? 'text-[15px]' : 'text-[16px]'
          }`}
        >
          {OFFER.companyName}
        </span>
        <span className="mt-1 text-[11px] font-medium tracking-wide text-steel-muted whitespace-nowrap">
          {OFFER.divisionName}
        </span>
      </span>
    </span>
  );
}
