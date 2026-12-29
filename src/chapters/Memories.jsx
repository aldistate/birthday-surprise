import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayContent } from '../data/birthday-content';
import ChapterHeader from '../components/ChapterHeader';
import Lightbox from '../components/Lightbox';
import Photo from '../components/Photo';

const { gallery } = birthdayContent;
const TILTS = [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2];
const TAPES = ['bg-blush/85', 'bg-[#efe2c8]/85'];

export default function Memories({ number, title }) {
  const [openIndex, setOpenIndex] = useState(null);
  const cardRefs = useRef([]);

  const close = () => {
    cardRefs.current[openIndex]?.focus();
    setOpenIndex(null);
  };

  return (
    <section className="mx-auto min-h-dvh max-w-5xl px-5 pb-40 pt-20">
      <ChapterHeader number={number} title={title} subtitle="Tap any photo to see it up close." />

      <ul className="mx-auto mt-12 grid gap-y-10 sm:mt-14 sm:grid-cols-2 sm:gap-x-8 md:grid-cols-3 md:gap-y-14 lg:gap-x-12">
        {gallery.map((item, i) => (
          <motion.li
            key={item.id}
            className="w-[86%] even:ml-auto sm:w-auto sm:even:ml-0"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={(el) => (cardRefs.current[i] = el)}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`View photo: ${item.caption}`}
              className="polaroid relative block w-full !pb-3 text-left transition-transform duration-500 ease-out active:scale-[0.98] hover:!rotate-0 hover:-translate-y-1.5"
              style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}
            >
              <span aria-hidden="true" className={`absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 shadow-sm ${TAPES[i % 2]}`} />
              <Photo src={item.image} alt={item.alt ?? item.caption} isPlaceholder={item.isPlaceholder} priority={i === 0} sizes="(min-width: 768px) 280px, (min-width: 640px) 45vw, 77vw" className="aspect-[4/5] bg-blush/40" />
              <span className="mt-3 block px-1 font-serif text-lg italic leading-snug text-cocoa sm:min-h-[2.6em]">{item.caption}</span>
              {item.date && <span className="mt-1 block px-1 text-[11px] uppercase tracking-[0.2em] text-gold-deep">{item.date}</span>}
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {openIndex !== null && <Lightbox items={gallery} index={openIndex} onIndexChange={setOpenIndex} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
