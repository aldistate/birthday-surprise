import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import LoveNotes from './LoveNotes';
import { birthdayContent } from '../data/birthday-content';

const { loveReasons } = birthdayContent;
const setup = () => render(<LoveNotes number={5} title="Things I Love About You" />);
const cards = () => screen.getAllByRole('button', { name: /^love note/i });
const isHidden = (el) => Boolean(el.closest('[aria-hidden="true"]'));

describe('Chapter 5 — Things I Love About You', () => {
  it('shows one closed card per configured reason', () => {
    setup();
    expect(cards()).toHaveLength(loveReasons.length);
    cards().forEach((c) => expect(c).toHaveAttribute('aria-pressed', 'false'));
    expect(isHidden(screen.getByText(loveReasons[0].message))).toBe(true);
    expect(screen.getByText(loveReasons[0].message)).not.toBeVisible(); // not only for screen readers: older browsers ignore backface-visibility
  });

  it('flips a card to reveal its note, and back again', () => {
    setup();
    fireEvent.click(cards()[0]);
    expect(cards()[0]).toHaveAttribute('aria-pressed', 'true');
    expect(isHidden(screen.getByText(loveReasons[0].message))).toBe(false);
    expect(cards()[0]).toHaveAccessibleName(`Love note 1: ${loveReasons[0].message}`);
    expect(cards()[1]).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(cards()[0]);
    expect(cards()[0]).toHaveAttribute('aria-pressed', 'false');
  });
});
