import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayContent } from '../data/birthday-content';
import { useFocusOnMount } from '../components/ChapterHeader';
import Cake from '../components/Cake';
import Confetti from '../components/Confetti';
import FloatingPetals from '../components/FloatingPetals';
import Photo from '../components/Photo';
import { roman } from '../components/Ornaments';
import { prefersReducedMotion } from '../lib/motion';

const { birthday, wifeName, birthdayDate } = birthdayContent;

export default function Birthday({ number }) {
  const [phase, setPhase] = useState('wish'); // wish → blow → done
  const [celebrate] = useState(() => !prefersReducedMotion());
  const headingRef = useFocusOnMount();
  const messageRef = useRef(null);

  // Once the candle is out, bring the message into view and to screen readers.
  useEffect(() => {
    if (phase !== 'done') return undefined;
    const timer = setTimeout(() => {
      const card = messageRef.current;
      if (!card) return;
      // on a phone the card is taller than the screen: start at its top, not in the middle of the message
      const block = card.offsetHeight > window.innerHeight ? 'start' : 'center';
      card.scrollIntoView?.({ behavior: celebrate ? 'smooth' : 'auto', block });
      card.focus({ preventScroll: true });
    }, 900);
    return () => clearTimeout(timer);
  }, [phase, celebrate]);

  return (
    <section className="relative mx-auto min-h-dvh max-w-4xl overflow-hidden px-5 pb-40 pt-20 text-center">
      <FloatingPetals count={8} />

      <p className="eyebrow">Chapter {roman(number)}</p>
      <h1 ref={headingRef} id="chapter-heading" tabIndex={-1} className="mt-4 font-serif text-3xl italic text-rose-deep outline-none sm:text-4xl">
        {birthday.heading}
      </h1>
      <p className="mt-1 break-words font-serif text-6xl font-medium leading-[1.05] text-cocoa sm:text-7xl md:text-8xl">{wifeName}</p>
      <div className="mt-5 flex items-center justify-center gap-4">
        <span aria-hidden="true" className="h-px w-12 bg-gold" />
        <p className="eyebrow">{birthdayDate}</p>
        <span aria-hidden="true" className="h-px w-12 bg-gold" />
      </div>

      <div className="relative mx-auto mt-8 w-[min(70vw,270px)]">
        <Cake lit={phase !== 'done'} className="w-full" />
        {phase === 'blow' && (
          <button
            type="button"
            aria-label="Blow out the candle"
            onClick={() => setPhase('done')}
            className="absolute left-1/2 top-0 h-[40%] w-[34%] -translate-x-1/2 rounded-full"
          >
            <span aria-hidden="true" className="absolute left-1/2 top-[6%] h-14 w-14 -translate-x-1/2 rounded-full border border-gold/80 motion-safe:animate-ping" />
          </button>
        )}
        {phase === 'done' && celebrate && <Confetti />}
      </div>

      <div aria-live="polite" className="mt-6 min-h-24">
        {phase === 'wish' && (
          <>
            <p className="font-serif text-2xl italic text-cocoa sm:text-3xl">{birthday.wishPrompt}</p>
            <button type="button" className="btn-ghost mt-5" onClick={() => setPhase('blow')}>
              {birthday.wishButton}
            </button>
          </>
        )}
        {phase === 'blow' && (
          <>
            <p className="font-serif text-2xl italic text-cocoa sm:text-3xl">{birthday.blowPrompt}</p>
            <p className="mt-2 text-sm text-cocoa-soft">Tap the flame.</p>
          </>
        )}
      </div>

      <AnimatePresence>
        {phase === 'done' && (
          <motion.article
            ref={messageRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="paper relative mx-auto -mt-16 grid scroll-mt-[calc(env(safe-area-inset-top)+1.5rem)] max-w-3xl items-center gap-8 rounded-2xl p-7 text-left shadow-[var(--shadow-card)] outline-none ring-1 ring-gold/20 sm:p-10 md:grid-cols-[210px_1fr]"
          >
            {birthday.image && (
              <figure className="polaroid mx-auto w-[min(60vw,210px)] -rotate-3">
                <Photo src={birthday.image.src} alt={birthday.image.alt} isPlaceholder={birthday.image.isPlaceholder} priority sizes="210px" className="aspect-[4/5] bg-blush/40" />
              </figure>
            )}
            <div>
              {birthday.message.map((line) => (
                <p key={line} className="mb-4 font-serif text-xl leading-relaxed text-cocoa sm:text-2xl">
                  {line}
                </p>
              ))}
              <p className="mt-6 font-serif text-lg italic text-rose-deep">{birthday.signature}</p>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
