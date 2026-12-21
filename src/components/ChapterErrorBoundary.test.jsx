import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ChapterErrorBoundary from './ChapterErrorBoundary';

function Broken() {
  throw new Error('chunk failed to load');
}

afterEach(() => vi.restoreAllMocks());

describe('ChapterErrorBoundary', () => {
  it('renders the chapter normally when nothing goes wrong', () => {
    render(<ChapterErrorBoundary><p>chapter content</p></ChapterErrorBoundary>);
    expect(screen.getByText('chapter content')).toBeInTheDocument();
  });

  it('shows a gentle message with a way to start again instead of a blank page', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {}); // React reports the caught error
    const onReset = vi.fn();
    render(<ChapterErrorBoundary onReset={onReset}><Broken /></ChapterErrorBoundary>);
    expect(screen.getByRole('heading', { name: /didn.t open/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Start again' }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
