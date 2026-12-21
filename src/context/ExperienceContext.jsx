import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { clearProgress, loadChapter, saveChapter } from '../lib/progress';

const ExperienceContext = createContext(null);

// Swallows an accidental double tap while the page is still transitioning, so no chapter is skipped.
const NAV_LOCK_MS = 600;

export function ExperienceProvider({ total, children }) {
  const [chapter, setChapter] = useState(() => loadChapter(total));
  const current = useRef(chapter);
  const lockedUntil = useRef(0);

  const goTo = useCallback(
    (index) => {
      const now = Date.now();
      const target = Math.min(Math.max(index, 0), total - 1);
      if (now < lockedUntil.current || target === current.current) return;
      lockedUntil.current = now + NAV_LOCK_MS;
      current.current = target;
      setChapter(target);
      saveChapter(target);
    },
    [total],
  );

  const value = useMemo(
    () => ({
      chapter,
      total,
      goTo,
      next: () => goTo(current.current + 1),
      prev: () => goTo(current.current - 1),
      restart: () => {
        lockedUntil.current = 0;
        goTo(0);
        clearProgress();
      },
    }),
    [chapter, total, goTo],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error('useExperience must be used inside <ExperienceProvider>');
  return ctx;
}
