import {Building2, UserRound} from 'lucide-react';
import {useState} from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass: string;
  objectPositionClass?: string;
  fallbackKind: 'structure' | 'portrait';
  fallbackLabel: string;
  caption?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClass,
  objectPositionClass = 'object-center',
  fallbackKind,
  fallbackLabel,
  caption,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="flex flex-col">
      <div
        className={`relative w-full overflow-hidden rounded-sm border border-steel-border bg-surface ${aspectClass}`}
      >
        {!hasError && src.trim().length > 0 ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${objectPositionClass}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-surface-elevated to-obsidian p-6 text-center">
            {fallbackKind === 'structure' ? (
              <Building2 className="h-10 w-10 text-gold/70" aria-hidden="true" />
            ) : (
              <UserRound className="h-10 w-10 text-gold/70" aria-hidden="true" />
            )}
            <p className="max-w-[26ch] text-[13px] leading-relaxed text-steel-muted">
              {fallbackLabel}
            </p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-[12.5px] leading-relaxed text-steel-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
