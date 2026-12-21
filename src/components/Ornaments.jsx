// Hand-drawn line ornaments in champagne gold. Decorative only.

const PETALS = [0, 72, 144, 216, 288];

function Blossom({ x, y, r = 5, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {PETALS.map((a) => (
        <ellipse key={a} cx="0" cy={-r} rx={r * 0.55} ry={r} transform={`rotate(${a})`} fill="var(--color-blush)" stroke="currentColor" strokeWidth="0.6" />
      ))}
      <circle r={r * 0.36} fill="currentColor" />
    </g>
  );
}

function Leaf({ x, y, rotate, size = 1 }) {
  return (
    <path
      d="M0 0c4-6 12-7 18-4c-5 5-12 7-18 4z"
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}
      fill="var(--color-cream)"
      stroke="currentColor"
      strokeWidth="0.7"
    />
  );
}

export function Divider({ className = '' }) {
  return (
    <svg viewBox="0 0 200 24" fill="none" aria-hidden="true" className={`h-6 w-44 text-gold ${className}`}>
      <path d="M4 12h66M130 12h66" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" />
      <Leaf x={74} y={13} rotate={-12} size={0.8} />
      <Leaf x={126} y={11} rotate={192} size={0.8} />
      <Blossom x={100} y={12} r={5} />
    </svg>
  );
}

export function FloralSprig({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={`text-gold ${className}`}>
      <path d="M6 116C24 96 44 70 62 52S92 26 104 18" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M40 76c-8-4-14-12-15-22M70 46c6-8 8-16 6-24" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" />
      <Leaf x={18} y={102} rotate={-70} />
      <Leaf x={30} y={88} rotate={20} size={0.9} />
      <Leaf x={50} y={64} rotate={-80} size={0.85} />
      <Leaf x={62} y={54} rotate={10} size={0.8} />
      <Leaf x={86} y={32} rotate={-60} size={0.7} />
      <circle cx="25" cy="53" r="2.6" fill="var(--color-blush)" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="76" cy="21" r="2.2" fill="var(--color-blush)" stroke="currentColor" strokeWidth="0.6" />
      <Blossom x={106} y={16} r={7} rotate={12} />
    </svg>
  );
}

export function Petal({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 28" aria-hidden="true" className={className} style={style}>
      <path d="M12 1C19 7 21 16 12 27C3 16 5 7 12 1z" fill="var(--color-rose)" opacity="0.55" />
      <path d="M12 4C16 9 16 17 12 24" stroke="var(--color-cream)" strokeWidth="0.6" fill="none" opacity="0.7" />
    </svg>
  );
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
export const roman = (n) => ROMAN[n - 1] ?? String(n);
