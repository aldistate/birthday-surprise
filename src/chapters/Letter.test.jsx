import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import Letter from './Letter';
import { birthdayContent } from '../data/birthday-content';

const { letter } = birthdayContent;
const lastParagraph = letter.paragraphs.at(-1);
const setup = () => render(<Letter number={6} title="A Letter from My Heart" />);
const typed = () => screen.getByTestId('typed-letter');
const skip = () => screen.queryByRole('button', { name: 'Skip animation' });

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Chapter 6 — A Letter from My Heart', () => {
  it('types the letter out gradually', () => {
    vi.useFakeTimers();
    setup();
    const start = typed().textContent.length;
    expect(typed()).not.toHaveTextContent(lastParagraph);
    act(() => vi.advanceTimersByTime(1500));
    expect(typed().textContent.length).toBeGreaterThan(start);
    expect(skip()).toBeInTheDocument();
  });

  it('keeps room for the word being typed, so it never jumps to the next line half-written', () => {
    vi.useFakeTimers();
    setup();
    const words = letter.paragraphs.join('\n\n').split(/\s+/);
    for (let i = 0; i < 12; i++) {
      act(() => vi.advanceTimersByTime(96));
      const text = [...typed().querySelectorAll('p')].map((p) => p.textContent).join('\n\n');
      expect(words).toContain(text.split(/\s+/).at(-1) || words[0]);
    }
  });

  it('skip shows the whole letter at once', () => {
    vi.useFakeTimers();
    setup();
    fireEvent.click(skip());
    expect(typed()).toHaveTextContent(lastParagraph);
    expect(skip()).not.toBeInTheDocument();
    expect(screen.getAllByText(letter.closing)).toHaveLength(2); // screen-reader copy + visible closing
  });

  it('keeps keyboard focus on the letter after the skip button disappears', () => {
    vi.useFakeTimers();
    setup();
    skip().focus();
    fireEvent.click(skip());
    expect(screen.getByRole('article')).toHaveFocus();
  });

  it('finishes on its own', () => {
    vi.useFakeTimers();
    setup();
    act(() => vi.advanceTimersByTime(60_000));
    expect(typed()).toHaveTextContent(lastParagraph);
    expect(skip()).not.toBeInTheDocument();
  });

  it('gives screen readers the full letter from the start', () => {
    setup();
    const readable = screen.getByTestId('letter-full-text');
    expect(readable.closest('[aria-hidden="true"]')).toBeNull();
    letter.paragraphs.forEach((p) => expect(readable).toHaveTextContent(p));
    expect(typed().closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('shows everything immediately when reduced motion is preferred', () => {
    vi.stubGlobal('matchMedia', (q) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
    setup();
    expect(typed()).toHaveTextContent(lastParagraph);
    expect(skip()).not.toBeInTheDocument();
  });
});
