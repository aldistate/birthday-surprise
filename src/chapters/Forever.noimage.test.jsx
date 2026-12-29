import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import Forever from './Forever';
import { renderChapter } from '../test/utils';
import { birthdayContent } from '../data/birthday-content';

// The owner may remove the closing photo; the finale must still open.
vi.mock('../data/birthday-content', async (importOriginal) => {
  const { birthdayContent } = await importOriginal();
  return { birthdayContent: { ...birthdayContent, finalMessage: { ...birthdayContent.finalMessage, image: null } } };
});

describe('Chapter 7 without a closing photo', () => {
  it('still shows the closing words', () => {
    renderChapter(<Forever number={7} title="Forever and Always" />);
    expect(screen.getByText(birthdayContent.finalMessage.heading)).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
