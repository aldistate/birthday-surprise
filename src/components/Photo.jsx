import { useState } from 'react';
import { Flower2 } from 'lucide-react';
import manifest from '../data/image-manifest.json';

// The only way photos render: small copies when there are any, lazy, labelled when temporary, and never a broken-image icon.
export default function Photo({ src, alt, isPlaceholder = false, sizes = '100vw', priority = false, className = '', imgClassName = 'object-cover' }) {
  const [failure, setFailure] = useState({ src: null, count: 0 });
  const failures = failure.src === src ? failure.count : 0;
  const copies = failures === 0 ? manifest[src] : undefined;
  const url = (w) => `${copies.base}-${w}.webp`;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {failures > (manifest[src] ? 1 : 0) ? (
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
        // `src` stays last: Safari starts loading as soon as it is set, so it must already know about `loading` and `srcSet`.
        <img
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onError={() => setFailure({ src, count: failures + 1 })}
          className={`h-full w-full ${imgClassName}`}
          sizes={copies && sizes}
          srcSet={copies?.widths.map((w) => `${url(w)} ${w}w`).join(', ')}
          src={copies ? url(copies.widths.at(-1)) : src}
        />
      )}
      {isPlaceholder && (
        <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-cream/85 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-cocoa-soft shadow-sm backdrop-blur-sm">
          Placeholder photo
        </span>
      )}
    </div>
  );
}
