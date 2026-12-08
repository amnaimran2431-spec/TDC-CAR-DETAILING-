import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function StudioImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#121212] via-[#0c0c0c] to-[#1a1610] p-6 text-center ${className}`}
      >
        <ShieldCheck className="h-8 w-8 text-[#C5A46D]/70 mb-3 stroke-[1.5]" />
        <span className="font-display text-xs tracking-[0.22em] uppercase text-white/70">
          TDC Detailing Studio
        </span>
        <span className="mt-1 text-xs text-[#A5A5A5] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
