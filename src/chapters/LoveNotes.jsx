import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { birthdayContent } from '../data/birthday-content';
import ChapterHeader from '../components/ChapterHeader';

const { loveReasons } = birthdayContent;
const pad = (n) => String(n).padStart(2, '0');

// backface-visibility alone leaves the secret readable (mirrored) wherever 3D is missing; swap the faces when the card is edge-on.
const side = (shown) => ({ visibility: shown ? 'visible' : 'hidden', transition: 'visibility 0s linear 0.1s, box-shadow 0.15s' });

function NoteCard({ n, message, open, onToggle }) {
  return (
    <button type="button" aria-pressed={open} onClick={onToggle} className="group block h-full w-full rounded-2xl text-left perspective-[1200px]">
      <motion.span
        // both faces share one grid cell, so the card grows to fit a long note instead of spilling over
        className="grid h-full w-full transform-3d"
        initial={false}
        animate={{ rotateY: open ? 180 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* front */}
        <span
          aria-hidden={open}
          style={side(!open)}
          className="relative flex aspect-[3/4] w-full min-w-0 flex-col items-center justify-between self-stretch rounded-2xl [grid-area:1/1] sm:aspect-[4/5] bg-gradient-to-br from-blush via-[#f8e7eb] to-[#efd0d8] p-4 shadow-[var(--shadow-soft)] ring-1 ring-gold/30 backface-hidden transition-shadow group-hover:shadow-[var(--shadow-card)]"
        >
          <span className="sr-only">Love note {n}, tap to reveal</span>
          <span aria-hidden="true" className="eyebrow !text-[0.6875rem]">
            No.
          </span>
          <span aria-hidden="true" className="flex flex-col items-center">
            <span className="font-serif text-5xl font-medium text-cocoa lining-nums sm:text-6xl">{pad(n)}</span>
            <Heart className="mt-2 h-4 w-4 text-rose" strokeWidth={1.4} fill="currentColor" />
          </span>
          <span aria-hidden="true" className="text-center text-[11px] uppercase tracking-[0.15em] text-cocoa sm:tracking-[0.25em]">
            Tap to reveal
          </span>
          <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-gold/40" />
        </span>

        {/* back */}
        <span
          aria-hidden={!open}
          style={side(open)}
          className="paper flex w-full min-w-0 rotate-y-180 flex-col items-center justify-center self-stretch rounded-2xl px-3.5 py-5 text-center [grid-area:1/1] sm:p-5 shadow-[var(--shadow-card)] ring-1 ring-gold/30 backface-hidden"
        >
          <span className="sr-only">Love note {n}:</span>{' '}
          <span className="font-serif text-[1.05rem] italic leading-snug text-cocoa sm:text-xl">{message}</span>
          <span aria-hidden="true" className="mt-4 h-px w-10 bg-gold" />
        </span>
      </motion.span>
    </button>
  );
}

export default function LoveNotes({ number, title }) {
  const [open, setOpen] = useState(() => new Set());
  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <section className="mx-auto min-h-dvh max-w-5xl px-5 pb-40 pt-20">
      <ChapterHeader number={number} title={title} subtitle="Tap each card to read what's inside." />
      <ul className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
        {loveReasons.map((reason, i) => (
          <motion.li
            key={reason.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <NoteCard n={i + 1} message={reason.message} open={open.has(reason.id)} onToggle={() => toggle(reason.id)} />
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
