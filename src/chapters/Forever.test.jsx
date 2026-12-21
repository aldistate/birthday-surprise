import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import Forever from './Forever';
import { renderChapter } from '../test/utils';
import { birthdayContent } from '../data/birthday-content';
import { saveChapter, STORAGE_KEY } from '../lib/progress';

const { finalMessage } = birthdayContent;
const setup = () => {
  saveChapter(6);
  return renderChapter(<Forever number={7} title="Forever and Always" />);
};

describe('Chapter 7 — Forever and Always', () => {
  it('shows the closing words, signature and best-memory photo', () => {
    setup();
    expect(screen.getByText(finalMessage.quote)).toBeInTheDocument();
    expect(screen.getByText(finalMessage.heading)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(finalMessage.signature.replace(/[[\]]/g, '\\$&')))).toBeInTheDocument();
    expect(screen.getByRole('img', { name: finalMessage.image.alt })).toBeInTheDocument();
  });

  it('lets her go back to the memories', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: 'Revisit Our Memories' }));
    expect(screen.getByTestId('chapter')).toHaveTextContent('2');
  });

  it('restarts the whole surprise from the invitation', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: 'Restart the Surprise' }));
    expect(screen.getByTestId('chapter')).toHaveTextContent('0');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
