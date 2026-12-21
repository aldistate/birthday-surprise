import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { saveChapter } from './lib/progress';

describe('App shell', () => {
  it('shows the invitation without chapter navigation on first visit', async () => {
    render(<App />);
    expect(await screen.findByRole('button', { name: 'Open Your Surprise' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Chapters' })).not.toBeInTheDocument();
  });

  it('resumes mid-way with working previous/next', async () => {
    saveChapter(2);
    render(<App />);
    const nav = await screen.findByRole('navigation', { name: 'Chapters' });
    expect(nav).toHaveTextContent('Chapter 3 of 7');
    expect(nav).toHaveTextContent('Our Beautiful Memories');
    fireEvent.click(screen.getByRole('button', { name: 'Next chapter' }));
    expect(await screen.findByText('Chapter 4 of 7')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Chapters' })).toHaveTextContent('Our Story');
  });

  it('has no next button on the final chapter', async () => {
    saveChapter(6);
    render(<App />);
    await screen.findByText('Chapter 7 of 7');
    expect(screen.queryByRole('button', { name: 'Next chapter' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous chapter' })).toBeInTheDocument();
  });

  it('renders the heading of the current chapter', async () => {
    saveChapter(3);
    render(<App />);
    expect(await screen.findByRole('heading', { level: 1, name: 'Our Story' })).toBeInTheDocument();
  });
});
