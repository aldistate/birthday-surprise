import { useState } from 'react';
import { Flower2 } from 'lucide-react';

// The only way photos render: lazy, labelled when temporary, and never a broken-image icon.
export default function Photo({ src, alt, isPlaceholder = false, className = '', imgClassName = 'object-cover' }) {
  const [failedSrc, setFailedSrc] = useState(null);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {failedSrc === src ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full min-h-32 w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush via-cream to-blush/70"
        >
          <Flower2 aria-hidden="true" className="h-8 w-8 text-rose" strokeWidth={1.1} />
          <span aria-hidden="true" className="font-serif text-sm italic text-cocoa-soft">
            photo coming soon
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
          className={`h-full w-full ${imgClassName}`}
        />
      )}
      {isPlaceholder && (
        <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-cream/85 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-cocoa-soft shadow-sm backdrop-blur-sm">
          Placeholder photo
        </span>
      )}
    </div>
  );
}
