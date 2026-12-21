export const STORAGE_KEY = 'alwmfy:progress:v1';

// Storage can be missing or throw (private browsing, blocked cookies): progress is a nicety, never a crash.
export function loadChapter(total) {
  try {
    const { chapter } = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    return Number.isInteger(chapter) && chapter >= 0 && chapter < total ? chapter : 0;
  } catch {
    return 0;
  }
}

export function saveChapter(chapter) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ chapter }));
  } catch {
    /* ignore */
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
