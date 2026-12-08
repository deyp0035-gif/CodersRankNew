import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSubtitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col justify-between p-6 bg-gradient-to-br from-[#EFECE6] via-[#E5E1D8] to-[#D9D4C9] text-[#141413] border border-[#141413]/10"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-tight text-[#6B6B68]">Coders Rank Studios</span>
          <Layers className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-base font-semibold leading-snug text-[#141413]">
            {fallbackTitle || alt}
          </p>
          {fallbackSubtitle && (
            <p className="mt-1 text-xs text-[#6B6B68]">{fallbackSubtitle}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
