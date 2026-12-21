import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ExperienceProvider, useExperience } from './ExperienceContext';
import { loadChapter, saveChapter, STORAGE_KEY } from '../lib/progress';

function Probe() {
  const x = useExperience();
  return (
    <div>
      <span data-testid="chapter">{x.chapter}</span>
      <span data-testid="total">{x.total}</span>
      <button onClick={x.next}>next</button>
      <button onClick={x.prev}>prev</button>
      <button onClick={() => x.goTo(2)}>goto</button>
      <button onClick={x.restart}>restart</button>
    </div>
  );
}

const setup = () => render(<ExperienceProvider total={7}><Probe /></ExperienceProvider>);
const chapter = () => Number(screen.getByTestId('chapter').textContent);
const click = (name) => fireEvent.click(screen.getByText(name));
const wait = (ms) => act(() => vi.advanceTimersByTime(ms));

afterEach(() => vi.useRealTimers());

describe('experience navigation', () => {
  it('resumes at the stored chapter', () => {
    saveChapter(4);
    setup();
    expect(chapter()).toBe(4);
    expect(screen.getByTestId('total').textContent).toBe('7');
  });

  it('next advances and remembers progress', () => {
    setup();
    click('next');
    expect(chapter()).toBe(1);
    expect(loadChapter(7)).toBe(1);
  });

  it('prev on the first chapter stays put', () => {
    setup();
    click('prev');
    expect(chapter()).toBe(0);
  });

  it('next on the last chapter stays put', () => {
    saveChapter(6);
    setup();
    click('next');
    expect(chapter()).toBe(6);
  });

  it('a rapid double tap advances exactly one chapter', () => {
    vi.useFakeTimers();
    setup();
    click('next');
    click('next');
    expect(chapter()).toBe(1);
    wait(700);
    click('next');
    expect(chapter()).toBe(2);
  });

  it('goTo jumps and persists', () => {
    setup();
    click('goto');
    expect(chapter()).toBe(2);
    expect(loadChapter(7)).toBe(2);
  });

  it('restart returns to the invitation and forgets progress', () => {
    saveChapter(6);
    setup();
    click('restart');
    expect(chapter()).toBe(0);
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
