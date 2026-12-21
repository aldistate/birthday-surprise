// Read per mount, so a person's reduced-motion setting is always respected.
export const prefersReducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

// Stable pseudo-random number in [0, 1) for decorative layouts, so they don't jump between renders.
export const seeded = (i, k) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
