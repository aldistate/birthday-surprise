import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Photo from './Photo';

const SWIPE_PX = 60;

// Full-screen photo viewer: buttons, arrow keys, Escape, and swipe on touch screens.
export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [direction, setDirection] = useState(0);
  const count = items.length;
  const item = items[index];

  const go = (step) => {
    setDirection(step);
    onIndexChange((index + step + count) % count);
  };

  useEffect(() => {
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && count > 1) go(1);
      else if (e.key === 'ArrowLeft' && count > 1) go(-1);
      else if (e.key === 'Tab') {
        // keep focus inside the dialog
        const focusable = [...dialogRef.current.querySelectorAll('button')];
        const first = focusable[0];
        const last = focusable.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const arrow = 'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 bg-cocoa/40 text-cream backdrop-blur-sm transition-colors hover:bg-cocoa/70';

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[70] flex flex-col bg-[#3b2e31]/95 px-[env(safe-area-inset-left)] text-cream backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="flex items-center justify-between px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6">
        <p className="text-xs tracking-[0.3em] text-blush">
          {index + 1} / {count}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo viewer" className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition-colors hover:bg-cream/10">
          <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 sm:px-20">
        {count > 1 && (
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${arrow} left-3 sm:left-6`}>
            <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={index}
            className="flex h-full w-full cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing"
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_PX || info.velocity.x < -500) go(1);
              else if (info.offset.x > SWIPE_PX || info.velocity.x > 500) go(-1);
            }}
          >
            <Photo
              src={item.image}
              alt={item.alt ?? item.caption}
              isPlaceholder={item.isPlaceholder}
              priority
              sizes="(min-width: 768px) 1000px, 77vw" // on phones the same copy the gallery already loaded
              className="h-full w-full"
              imgClassName="pointer-events-none select-none object-contain"
            />
          </motion.div>
        </AnimatePresence>
        {count > 1 && (
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${arrow} right-3 sm:right-6`}>
            <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}
      </div>

      <div className="px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-center sm:pb-[max(1.75rem,env(safe-area-inset-bottom))]">
        <p className="mx-auto max-w-xl text-balance font-serif text-xl italic leading-snug sm:text-2xl">{item.caption}</p>
        {item.date && <p className="mt-2 text-xs uppercase tracking-[0.3em] text-blush">{item.date}</p>}
      </div>
    </motion.div>
  );
}
