import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Photo from './Photo';

describe('Photo', () => {
  it('renders a lazy image with alt text', () => {
    render(<Photo src="/images/a.jpg" alt="Pink peonies" />);
    const img = screen.getByRole('img', { name: 'Pink peonies' });
    expect(img).toHaveAttribute('src', '/images/a.jpg');
    expect(img).toHaveAttribute('loading', 'lazy');
  });

  it('marks placeholder photos subtly', () => {
    render(<Photo src="/images/a.jpg" alt="x" isPlaceholder />);
    expect(screen.getByText(/placeholder photo/i)).toBeInTheDocument();
  });

  it('shows no marker for real photos', () => {
    render(<Photo src="/images/a.jpg" alt="x" isPlaceholder={false} />);
    expect(screen.queryByText(/placeholder photo/i)).not.toBeInTheDocument();
  });

  it('falls back to a soft floral tile when the file is missing', () => {
    const { container } = render(<Photo src="/images/typo.jpg" alt="Our first trip" />);
    fireEvent.error(screen.getByRole('img', { name: 'Our first trip' }));
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByRole('img', { name: 'Our first trip' })).toBeInTheDocument();
  });
});
