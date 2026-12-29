import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Story from './Story';
import { birthdayContent } from '../data/birthday-content';

const { timeline } = birthdayContent;
const setup = () => render(<Story number={4} title="Our Story" />);

describe('Chapter 4 — Our Story', () => {
  it('renders every moment in order with its date and title', () => {
    setup();
    const titles = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(titles).toEqual(timeline.map((t) => t.title));
    timeline.filter((t) => t.date).forEach((t) => expect(screen.getAllByText(t.date).length).toBeGreaterThan(0));
    timeline.forEach((t) => expect(screen.getByText(t.description)).toBeInTheDocument());
  });

  it('shows a photo only for moments that have one', () => {
    setup();
    const withImage = timeline.filter((t) => t.image);
    expect(screen.getAllByRole('img')).toHaveLength(withImage.length);
    withImage.forEach((t) => expect(screen.getByRole('img', { name: t.image.alt })).toBeInTheDocument());
  });
});
