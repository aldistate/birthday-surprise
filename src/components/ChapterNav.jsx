import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useExperience } from '../context/ExperienceContext';
import { CHAPTERS } from '../chapters';
import { roman } from './Ornaments';

export default function ChapterNav() {
  const { chapter, total, next, prev } = useExperience();
  const n = chapter + 1;

  return (
    <nav aria-label="Chapters" className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-cream px-[env(safe-area-inset-left)] pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-3xl items-center gap-2 px-3 py-2 sm:gap-4 sm:py-2.5 sm:px-6">
        <div className="w-11 shrink-0 sm:w-36">
          <button type="button" onClick={prev} aria-label="Previous chapter" className="nav-btn">
            <ChevronLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Previous</span>
          </button>
        </div>

        <div className="min-w-0 flex-1 text-center">
          <p className="eyebrow !text-[0.6875rem]">
            <span aria-hidden="true">
              {roman(n)} &middot; {roman(total)}
            </span>
            <span className="sr-only">
              Chapter {n} of {total}
            </span>
          </p>
          <p className="truncate font-serif text-[1.05rem] italic leading-snug text-cocoa">{CHAPTERS[chapter].title}</p>
          <ol aria-hidden="true" className="mt-1.5 flex justify-center gap-1.5">
            {CHAPTERS.map((c, i) => (
              <li
                key={c.title}
                className={`h-1 rounded-full transition-all duration-500 ${i === chapter ? 'w-5 bg-gold-deep' : i < chapter ? 'w-1 bg-gold' : 'w-1 bg-gold/30'}`}
              />
            ))}
          </ol>
        </div>

        <div className="flex w-11 shrink-0 justify-end sm:w-36">
          {n < total && (
            <button type="button" onClick={next} aria-label="Next chapter" className="nav-btn">
              <span className="hidden sm:inline">Next</span>
              <ChevronRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
