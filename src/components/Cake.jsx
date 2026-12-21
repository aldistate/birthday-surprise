import { AnimatePresence, motion } from 'framer-motion';

// Two-tier birthday cake in the site's palette. `lit` controls the flame; the smoke wisp shows once it's out.
export default function Cake({ lit, className = '' }) {
  return (
    <svg viewBox="0 0 240 260" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="cake-glow">
          <stop offset="0%" stopColor="#ffe7b0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffe7b0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cake-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#f2a65a" />
          <stop offset="55%" stopColor="#ffd27a" />
          <stop offset="100%" stopColor="#fff4d6" />
        </linearGradient>
        <linearGradient id="cake-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b8955a" />
          <stop offset="50%" stopColor="#e2c58e" />
          <stop offset="100%" stopColor="#b8955a" />
        </linearGradient>
        <pattern id="cake-stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="8" height="8" fill="#fffaf3" />
          <rect width="4" height="8" fill="#e8b9c4" />
        </pattern>
      </defs>

      {/* stand */}
      <ellipse cx="120" cy="246" rx="62" ry="6" fill="#59464a" opacity="0.12" />
      <path d="M100 244h40l-6-14h-28z" fill="url(#cake-gold)" />
      <ellipse cx="120" cy="230" rx="104" ry="9" fill="url(#cake-gold)" />
      <ellipse cx="120" cy="228" rx="100" ry="7" fill="#f3e6cf" />

      {/* bottom tier */}
      <rect x="32" y="150" width="176" height="78" rx="10" fill="#fffaf3" stroke="#e6cfd5" strokeWidth="1" />
      <path d="M32 162c0-7 5-12 12-12h152c7 0 12 5 12 12v4c-6 0-8 10-14 10s-7-8-13-8-7 12-14 12-7-10-14-10-7 8-14 8-8-12-15-12-7 10-14 10-7-8-14-8-7 12-14 12-8-10-14-10-7 8-14 8-6-6-6-6z" fill="#f4dde2" />
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={44 + i * 15.2} cy="206" r="2.2" fill="url(#cake-gold)" />
      ))}
      <path d="M32 216h176" stroke="#e6cfd5" strokeWidth="1" />

      {/* top tier */}
      <rect x="62" y="96" width="116" height="58" rx="9" fill="#f4dde2" stroke="#e3bcc6" strokeWidth="1" />
      <path d="M62 106c0-6 4-10 10-10h96c6 0 10 4 10 10v3c-5 0-6 9-11 9s-6-7-11-7-6 10-11 10-6-8-11-8-6 7-11 7-6-9-12-9-6 8-11 8-6-7-11-7-6 6-6 6z" fill="#d9a0ae" />
      {[78, 98, 120, 142, 162].map((x) => (
        <g key={x}>
          <circle cx={x} cy="96" r="4.5" fill="#fffaf3" stroke="#e3bcc6" strokeWidth="0.8" />
          <circle cx={x} cy="96" r="1.6" fill="#c98798" />
        </g>
      ))}

      {/* candle */}
      <rect x="114" y="50" width="12" height="44" rx="3" fill="url(#cake-stripes)" stroke="#e3bcc6" strokeWidth="0.8" />
      <path d="M120 50v-6" stroke="#59464a" strokeWidth="1.4" strokeLinecap="round" />

      <AnimatePresence>
        {lit && (
          <motion.g key="flame" initial={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.2 }} transition={{ duration: 0.5 }} style={{ transformOrigin: '120px 44px' }}>
            <circle className="flame-glow" cx="120" cy="30" r="26" fill="url(#cake-glow)" />
            <path className="flame" d="M120 14c6 8 9 14 9 20a9 9 0 0 1-18 0c0-6 3-12 9-20z" fill="url(#cake-flame)" />
            <path className="flame" d="M120 26c2.5 3.5 4 6 4 8.5a4 4 0 0 1-8 0c0-2.5 1.5-5 4-8.5z" fill="#fff8e7" />
          </motion.g>
        )}
      </AnimatePresence>
      {!lit && (
        <motion.path
          d="M120 43c-6-6 6-10 0-16s6-10 0-16"
          fill="none"
          stroke="#7a6266"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.55, y: 0 }}
          animate={{ pathLength: 1, opacity: 0, y: -18 }}
          transition={{ duration: 2.4, ease: 'easeOut' }}
        />
      )}
    </svg>
  );
}
