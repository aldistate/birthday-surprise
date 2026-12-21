import { describe, it, expect, vi, afterEach } from 'vitest';
import { loadChapter, saveChapter, clearProgress, STORAGE_KEY } from './progress';

afterEach(() => vi.restoreAllMocks());

describe('chapter progress', () => {
  it('starts at the first chapter when nothing is stored', () => {
    expect(loadChapter(7)).toBe(0);
  });

  it('restores a saved chapter', () => {
    saveChapter(3);
    expect(loadChapter(7)).toBe(3);
  });

  it.each([['{bad json'], ['{"chapter":99}'], ['{"chapter":-1}'], ['{"chapter":"x"}'], ['{"chapter":2.5}']])(
    'falls back to the first chapter for junk value %s',
    (raw) => {
      localStorage.setItem(STORAGE_KEY, raw);
      expect(loadChapter(7)).toBe(0);
    },
  );

  it('survives storage that throws (private browsing)', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(loadChapter(7)).toBe(0);
    expect(() => saveChapter(2)).not.toThrow();
    expect(() => clearProgress()).not.toThrow();
  });

  it('clearProgress forgets the saved chapter', () => {
    saveChapter(5);
    clearProgress();
    expect(loadChapter(7)).toBe(0);
  });
});
