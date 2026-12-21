import { describe, it, expect, vi, afterEach } from 'vitest';
import { screen, fireEvent, act } from '@testing-library/react';
import Invitation from './Invitation';
import { renderChapter } from '../test/utils';
import { loadChapter } from '../lib/progress';

afterEach(() => vi.useRealTimers());

describe('Chapter 1 — The Invitation', () => {
  it('shows the invitation copy', () => {
    renderChapter(<Invitation />);
    expect(screen.getByRole('heading', { level: 1, name: 'For My Dearest Love' })).toBeInTheDocument();
    expect(screen.getByText('I have something special prepared just for you.')).toBeInTheDocument();
    expect(screen.getByText('A little surprise, made with all my love.')).toBeInTheDocument();
  });

  it('opens the envelope first, then moves to chapter 2 exactly once', () => {
    vi.useFakeTimers();
    renderChapter(<Invitation />);
    const button = screen.getByRole('button', { name: 'Open Your Surprise' });
    fireEvent.click(button);
    expect(button).toBeDisabled();
    expect(screen.getByTestId('chapter')).toHaveTextContent('0');
    act(() => vi.advanceTimersByTime(2400));
    expect(screen.getByTestId('chapter')).toHaveTextContent('1');
    expect(loadChapter(7)).toBe(1);
  });
});
