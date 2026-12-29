import { motion } from 'framer-motion';
import { Images, RotateCcw } from 'lucide-react';
import { birthdayContent } from '../data/birthday-content';
import { useExperience } from '../context/ExperienceContext';
import ChapterHeader from '../components/ChapterHeader';
import FloatingPetals from '../components/FloatingPetals';
import Photo from '../components/Photo';

const { finalMessage } = birthdayContent;
const MEMORIES_CHAPTER = 2;

const reveal = (delay) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 1.2, ease: [0.22, 1, 0.36, 1] },
});

export default function Forever({ number, title }) {
  const { goTo, restart } = useExperience();

  return (
    <section className="relative min-h-dvh overflow-hidden bg-[linear-gradient(180deg,var(--color-cream)_0%,#fcf0f2_35%,var(--color-blush)_100%)] -mx-[env(safe-area-inset-left)] px-[calc(env(safe-area-inset-left)+1.25rem)] pb-40 pt-20 text-center">
      <FloatingPetals count={18} />
      <div className="relative">
        <ChapterHeader number={number} title={title} />

        {finalMessage.image && (
          <motion.figure {...reveal(0.2)} className="relative mx-auto mt-14 w-[min(66vw,290px)]">
            <span aria-hidden="true" className="absolute -inset-3 rounded-t-full border border-gold/60" />
            <Photo
              src={finalMessage.image.src}
              alt={finalMessage.image.alt}
              isPlaceholder={finalMessage.image.isPlaceholder}
              priority
              sizes="(min-width: 440px) 290px, 66vw"
              className="aspect-[3/4] rounded-t-full bg-blush/40 shadow-[var(--shadow-card)] ring-1 ring-gold/40"
            />
          </motion.figure>
        )}

        <motion.blockquote {...reveal(0.5)} className="relative mx-auto mt-16 max-w-2xl">
          <span aria-hidden="true" className="absolute -top-10 left-1/2 -translate-x-1/2 font-serif text-7xl leading-none text-gold">
            &ldquo;
          </span>
          <p className="text-balance font-serif text-3xl italic leading-snug text-cocoa sm:text-4xl md:text-[2.75rem]">{finalMessage.quote}</p>
        </motion.blockquote>

        <motion.svg {...reveal(0.8)} viewBox="0 0 120 24" aria-hidden="true" className="mx-auto mt-8 h-6 w-32 text-gold">
          <motion.path
            d="M2 12h44M74 12h44M60 19s-7-4.5-7-9a3.6 3.6 0 0 1 7-1.5A3.6 3.6 0 0 1 67 10c0 4.5-7 9-7 9z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 2, ease: 'easeInOut' }}
          />
        </motion.svg>

        <motion.p {...reveal(1.1)} className="mt-6 text-balance font-serif text-4xl font-medium text-rose-deep sm:text-5xl">
          {finalMessage.heading}
        </motion.p>
        <motion.p {...reveal(1.4)} className="mt-4 font-serif text-xl italic text-cocoa-soft">
          &mdash; {finalMessage.signature}
        </motion.p>

        <motion.div {...reveal(1.7)} className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button type="button" className="btn-primary" onClick={() => goTo(MEMORIES_CHAPTER)}>
            <Images aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            Revisit Our Memories
          </button>
          <button type="button" className="btn-ghost" onClick={restart}>
            <RotateCcw aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            Restart the Surprise
          </button>
        </motion.div>
      </div>
    </section>
  );
}
