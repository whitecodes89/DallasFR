import { useState } from 'react';
import { Home } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectRatioClass?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectRatioClass = 'aspect-[4/3]',
  loading = 'lazy',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 flex flex-col items-center justify-center p-6 text-center ${aspectRatioClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Home className="w-8 h-8 text-amber-gold-soft/80 mb-2" strokeWidth={1.5} />
        <p className="text-xs font-medium text-white/80 max-w-xs">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface-muted ${aspectRatioClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
