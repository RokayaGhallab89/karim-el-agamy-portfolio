import { useEffect, useState } from 'react';
import { Film } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fallbackLabel?: string;
  style?: React.CSSProperties;
}

export function ResilientImage({
  src,
  srcSet,
  sizes,
  fallbackSrc,
  alt,
  className = '',
  loading = 'eager',
  decoding = 'async',
  fallbackLabel,
  style,
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [currentSrcSet, setCurrentSrcSet] = useState(srcSet);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setCurrentSrcSet(srcSet);
    setHasError(false);
  }, [src, srcSet]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setCurrentSrcSet(undefined);
      return;
    }
    setHasError(true);
  };

  if (hasError || !currentSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#191a1f] via-[#111215] to-[#08090b] p-6 text-center ${className}`}
      >
        <Film className="mb-3 h-6 w-6 text-[#d89b4e]/60" aria-hidden="true" />
        <span className="font-display text-xs uppercase tracking-[0.2em] text-[#b4aaa0]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      srcSet={currentSrcSet}
      sizes={sizes}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={handleError}
      style={style}
      className={className}
    />
  );
}
