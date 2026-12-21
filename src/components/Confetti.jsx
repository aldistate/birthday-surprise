import { motion } from 'framer-motion';
import { seeded } from '../lib/motion';

const COLORS = ['#C98798', '#C5A46D', '#F4DDE2', '#E8B9C4', '#D9C08F', '#FFFFFF'];

// A soft burst from the candle: paper pieces rise, drift and fall. Rendered only when motion is welcome.
export default function Confetti({ pieces = 42 }) {
  return (
    <div data-testid="confetti" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[18%] z-30 h-0 w-0">
      {Array.from({ length: pieces }, (_, i) => {
        const r = (k) => seeded(i, k);
        const w = 5 + r(1) * 6;
        return (
          <motion.span
            key={i}
            className="absolute block shadow-[0_1px_1px_rgb(89_70_74/0.15)]"
            style={{ width: w, height: r(2) > 0.5 ? w * 1.6 : w, background: COLORS[i % COLORS.length], borderRadius: r(3) > 0.6 ? '50%' : 2 }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
            animate={{
              x: (r(4) - 0.5) * 520,
              y: [0, -120 - r(5) * 160, 260 + r(6) * 260],
              opacity: [1, 1, 0],
              rotate: (r(7) - 0.5) * 900,
              scale: 1,
            }}
            transition={{ duration: 2.6 + r(8) * 1.4, ease: 'easeOut', times: [0, 0.28, 1], delay: r(9) * 0.15 }}
          />
        );
      })}
    </div>
  );
}
