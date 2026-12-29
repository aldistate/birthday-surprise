import { useEffect, useRef } from 'react';
import { Divider, roman } from './Ornaments';

// Moves focus to the new chapter's heading so keyboard and screen-reader users land at the top.
export function useFocusOnMount() {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return ref;
}

export default function ChapterHeader({ number, title, subtitle }) {
  const ref = useFocusOnMount();
  return (
    <header className="text-center">
      <p className="eyebrow">Chapter {roman(number)}</p>
      <h1 ref={ref} id="chapter-heading" tabIndex={-1} className="mt-3 text-balance font-serif text-4xl font-medium leading-tight text-cocoa outline-none sm:text-5xl md:text-6xl">
        {title}
      </h1>
      <Divider className="mx-auto mt-5" />
      {subtitle && <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-cocoa-soft">{subtitle}</p>}
    </header>
  );
}
