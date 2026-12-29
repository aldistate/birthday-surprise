import { motion } from 'framer-motion';
import { birthdayContent } from '../data/birthday-content';
import ChapterHeader from '../components/ChapterHeader';
import Photo from '../components/Photo';

const { timeline } = birthdayContent;

export default function Story({ number, title }) {
  return (
    <section className="mx-auto min-h-dvh max-w-5xl px-5 pb-40 pt-20">
      <ChapterHeader number={number} title={title} subtitle="The little chapters that led us here." />

      <ol className="relative mx-auto mt-16 max-w-4xl">
        <span aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-gold/0 via-gold/70 to-gold/0 md:left-1/2" />
        {timeline.map((item, i) => {
          const left = i % 2 === 0;
          const last = i === timeline.length - 1;
          return (
            <motion.li
              key={i} // several items share an id
              className="relative pb-14 pl-12 last:pb-4 md:grid md:grid-cols-2 md:gap-20 md:pl-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                aria-hidden="true"
                className={`absolute left-4 top-1.5 flex -translate-x-1/2 items-center justify-center rounded-full bg-cream ring-[6px] ring-cream md:left-1/2 ${last ? 'h-5 w-5' : 'h-3 w-3 border border-gold'}`}
              >
                {last && (
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-rose">
                    <path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor" />
                  </svg>
                )}
              </span>
              <div className={left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}>
                <p className="eyebrow">{item.date}</p>
                <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-cocoa sm:text-3xl">{item.title}</h2>
                <p className="mt-3 leading-relaxed text-cocoa-soft">{item.description}</p>
                {item.image && (
                  <Photo
                    src={item.image.src}
                    alt={item.image.alt}
                    isPlaceholder={item.image.isPlaceholder}
                    sizes="(min-width: 480px) 384px, 78vw"
                    className={`mt-5 aspect-[4/3] max-w-sm rounded-xl bg-blush/40 shadow-[var(--shadow-soft)] ring-1 ring-gold/20 ${left ? 'md:ml-auto' : ''}`}
                  />
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
