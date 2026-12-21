import { Petal } from './Ornaments';
import { seeded as rand } from '../lib/motion';

export default function FloatingPetals({ count = 12, className = '' }) {
  return (
    <div aria-hidden="true" className={`petals pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        const size = 10 + rand(i, 1) * 14;
        const duration = 16 + rand(i, 2) * 14;
        return (
          <span
            key={i}
            className="petal absolute top-0"
            style={{
              left: `${rand(i, 3) * 100}%`,
              animationDuration: `${duration}s`,
              animationDelay: `-${rand(i, 4) * duration}s`,
              '--drift': `${(rand(i, 5) - 0.5) * 160}px`,
              '--spin': `${180 + rand(i, 6) * 360}deg`,
            }}
          >
            <Petal className="petal-sway block" style={{ width: size, height: size * 1.15, animationDelay: `-${rand(i, 7) * 6}s` }} />
          </span>
        );
      })}
    </div>
  );
}
