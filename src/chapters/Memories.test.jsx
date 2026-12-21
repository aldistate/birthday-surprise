import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import Memories from './Memories';
import { birthdayContent } from '../data/birthday-content';

const { gallery } = birthdayContent;
const n = gallery.length;
const setup = () => render(<Memories number={3} title="Our Beautiful Memories" />);
const cards = () => screen.getAllByRole('button', { name: /^view photo/i });

describe('Chapter 3 — Our Beautiful Memories', () => {
  it('shows one polaroid per configured memory, with its caption', () => {
    setup();
    expect(cards()).toHaveLength(n);
    gallery.forEach((g) => expect(screen.getByText(g.caption)).toBeInTheDocument());
  });

  it('opens a lightbox and browses with wrap-around', () => {
    setup();
    fireEvent.click(cards()[0]);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(within(dialog).getByText(gallery[0].caption)).toBeInTheDocument();
    expect(within(dialog).getByText(`1 / ${n}`)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Next photo' }));
    expect(within(dialog).getByText(`2 / ${n}`)).toBeInTheDocument();
    expect(within(dialog).getByText(gallery[1].caption)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Previous photo' }));
    fireEvent.click(within(dialog).getByRole('button', { name: 'Previous photo' }));
    expect(within(dialog).getByText(`${n} / ${n}`)).toBeInTheDocument();
  });

  it('works from the keyboard and returns focus to the photo being viewed', async () => {
    setup();
    fireEvent.click(cards()[0]);
    expect(screen.getByRole('button', { name: 'Close photo viewer' })).toHaveFocus();
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(within(screen.getByRole('dialog')).getByText(`2 / ${n}`)).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument()); // exit animation completes async
    expect(cards()[1]).toHaveFocus();
  });

  it('keeps keyboard focus inside the open lightbox', () => {
    setup();
    fireEvent.click(cards()[0]);
    const close = screen.getByRole('button', { name: 'Close photo viewer' });
    const buttons = within(screen.getByRole('dialog')).getAllByRole('button');
    buttons.at(-1).focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(close).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(buttons.at(-1)).toHaveFocus();
  });
});
