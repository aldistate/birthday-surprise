import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FastForward } from 'lucide-react';
import { birthdayContent } from '../data/birthday-content';
import ChapterHeader from '../components/ChapterHeader';
import { Divider, FloralSprig } from '../components/Ornaments';
import { useTypewriter } from '../hooks/useTypewriter';
import { prefersReducedMotion } from '../lib/motion';

const { letter } = birthdayContent;
const BODY = letter.paragraphs.join('\n\n');
const bodyClass = 'space-y-5 font-serif text-[1.3rem] leading-relaxed text-cocoa sm:text-2xl sm:leading-relaxed';

export default function Letter({ number, title }) {
  const [animate] = useState(() => !prefersReducedMotion());
  const { shown, done, skip } = useTypewriter(BODY, { speed: 32, enabled: animate });
  const typed = shown.split('\n\n');
  const restOfWord = BODY.slice(shown.length).match(/^\S*/)[0];
  const letterRef = useRef(null);
  const skipToEnd = () => {
    skip();
    letterRef.current?.focus({ preventScroll: true }); // the skip button disappears; don't drop keyboard focus
  };

  return (
    <section className="mx-auto min-h-dvh max-w-5xl px-5 pb-40 pt-20">
      <ChapterHeader number={number} title={title} />

      <article ref={letterRef} tabIndex={-1} className="paper relative mx-auto mt-12 max-w-2xl outline-none overflow-hidden rounded-sm px-7 py-14 shadow-[var(--shadow-card)] ring-1 ring-gold/25 sm:px-14 sm:py-16">
        <FloralSprig className="pointer-events-none absolute -left-3 -top-3 w-24 opacity-80 sm:w-32" />
        <FloralSprig className="pointer-events-none absolute -bottom-3 -right-3 w-24 rotate-180 opacity-80 sm:w-32" />
        <span aria-hidden="true" className="absolute inset-x-10 top-6 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

        {/* what screen readers get: the whole letter, immediately */}
        <div data-testid="letter-full-text" className="sr-only">
          <p>{letter.greeting}</p>
          {letter.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>{letter.closing}</p>
          <p>{letter.signature}</p>
        </div>

        <div aria-hidden="true" className="relative">
          <p className="font-serif text-2xl italic text-rose-deep sm:text-3xl">{letter.greeting}</p>
          {/* the invisible full text reserves the letter's final size, so the paper doesn't grow while typing */}
          <div className="mt-6 grid">
            <div className={`invisible [grid-area:1/1] ${bodyClass}`}>
              {letter.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div data-testid="typed-letter" className={`[grid-area:1/1] ${bodyClass}`}>
              {typed.map((p, i) => (
                <p key={i}>
                  {p}
                  {!done && i === typed.length - 1 && (
                    <>
                      {/* both keep the line breaks steady: the caret takes no space, the rest of the word already does */}
                      <span className="caret absolute ml-0.5 h-[1em] w-px translate-y-[0.15em] bg-rose-deep" />
                      <span className="invisible">{restOfWord}</span>
                    </>
                  )}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-10 min-h-28 text-right">
            {done && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
                <p className="font-serif text-xl italic text-cocoa-soft">{letter.closing}</p>
                <p className="mt-1 font-serif text-3xl italic text-rose-deep">{letter.signature}</p>
                <Divider className="ml-auto mt-4 !w-32" />
              </motion.div>
            )}
          </div>
        </div>
      </article>

      <div className="mt-8 flex h-12 justify-center">
        {!done && (
          <button type="button" onClick={skipToEnd} className="btn-ghost">
            <FastForward aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            Skip animation
          </button>
        )}
      </div>
    </section>
  );
}
