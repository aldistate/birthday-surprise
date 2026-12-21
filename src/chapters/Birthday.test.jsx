import { describe, it, expect, vi, afterEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import Birthday from './Birthday';
import { renderChapter } from '../test/utils';
import { birthdayContent as c } from '../data/birthday-content';

const setup = () => renderChapter(<Birthday number={2} title="Happy Birthday, My Love" />);

afterEach(() => vi.unstubAllGlobals());

describe('Chapter 2 — Happy Birthday', () => {
  it('shows the birthday heading, her name and the date', () => {
    setup();
    expect(screen.getByRole('heading', { level: 1, name: c.birthday.heading })).toBeInTheDocument();
    expect(screen.getByText(c.wifeName)).toBeInTheDocument();
    expect(screen.getByText('31 May 2027')).toBeInTheDocument();
  });

  it('guides her from wish, to candle, to the birthday message with confetti', () => {
    setup();
    expect(screen.getByText(c.birthday.wishPrompt)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Blow out the candle' })).not.toBeInTheDocument(); // wish first
    expect(screen.queryByText(c.birthday.message[0])).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: c.birthday.wishButton }));
    expect(screen.getByText(c.birthday.blowPrompt)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Blow out the candle' }));
    expect(screen.getByText(c.birthday.message[0])).toBeInTheDocument();
    expect(screen.getByText(c.birthday.signature)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Blow out the candle' })).not.toBeInTheDocument();
    expect(screen.getByTestId('confetti')).toBeInTheDocument();
  });

  it('skips confetti for people who prefer reduced motion', () => {
    vi.stubGlobal('matchMedia', (q) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
    setup();
    fireEvent.click(screen.getByRole('button', { name: c.birthday.wishButton }));
    fireEvent.click(screen.getByRole('button', { name: 'Blow out the candle' }));
    expect(screen.getByText(c.birthday.message[0])).toBeInTheDocument();
    expect(screen.queryByTestId('confetti')).not.toBeInTheDocument();
  });
});
