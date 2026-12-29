import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Photo from './Photo';

vi.mock('../data/image-manifest.json', () => ({ default: { '/images/big.jpg': { base: '/images/optimized/big', widths: [480, 960] } } }));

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

  it('serves small copies of a photo that has them, and lets the browser choose', () => {
    render(<Photo src="/images/big.jpg" alt="x" sizes="80vw" />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('srcset', '/images/optimized/big-480.webp 480w, /images/optimized/big-960.webp 960w');
    expect(img).toHaveAttribute('sizes', '80vw');
  });

  it('uses the original when a small copy cannot load, then the floral tile', () => {
    const { container } = render(<Photo src="/images/big.jpg" alt="x" />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByRole('img')).toHaveAttribute('src', '/images/big.jpg');
    expect(screen.getByRole('img')).not.toHaveAttribute('srcset');
    fireEvent.error(screen.getByRole('img'));
    expect(container.querySelector('img')).toBeNull();
  });

  it('loads a first-screen photo right away', () => {
    render(<Photo src="/images/a.jpg" alt="x" priority />);
    expect(screen.getByRole('img')).toHaveAttribute('loading', 'eager');
  });

  it('falls back to a soft floral tile when the file is missing', () => {
    const { container } = render(<Photo src="/images/typo.jpg" alt="Our first trip" />);
    fireEvent.error(screen.getByRole('img', { name: 'Our first trip' }));
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByRole('img', { name: 'Our first trip' })).toBeInTheDocument();
  });
});
