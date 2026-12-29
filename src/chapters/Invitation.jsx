import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useExperience } from '../context/ExperienceContext';
import { birthdayContent } from '../data/birthday-content';
import { useFocusOnMount } from '../components/ChapterHeader';
import FloatingPetals from '../components/FloatingPetals';
import { Divider, FloralSprig } from '../components/Ornaments';

const { opening, tagline } = birthdayContent;
const EASE = [0.22, 1, 0.36, 1];
const OPEN_MS = 2000; // ribbon → seal → flap → letter rises, then on to chapter 2

function WaxSeal() {
  return (
    <div
      className="flex h-full w-full items-center justify-center shadow-[0_6px_14px_-4px_rgb(89_70_74/0.45)]"
      style={{
        borderRadius: '47% 53% 50% 50% / 52% 46% 54% 48%',
        background: 'radial-gradient(circle at 35% 30%, #ecd3a0, #c9a465 45%, #a8854a 75%, #8f6f3b)',
      }}
    >
      <div className="flex h-[74%] w-[74%] items-center justify-center rounded-full border border-[#f3e2bd]/50 shadow-[inset_0_1px_3px_rgb(89_70_74/0.35)]">
        <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" aria-hidden="true">
          <path d="M12 20s-7-4.4-7-9.6A3.9 3.9 0 0 1 12 8.2a3.9 3.9 0 0 1 7 2.2C19 15.6 12 20 12 20z" fill="#9c7a41" stroke="#f1dcae" strokeWidth="0.8" />
        </svg>
      </div>
    </div>
  );
}

function Envelope({ open }) {
  return (
    <motion.div
      className="relative mx-auto aspect-[10/7] w-[min(78vw,40svh)] sm:w-[min(78vw,340px)]"
      style={{ perspective: 1100 }}
      animate={open ? { y: 24 } : { y: [0, -6, 0] }}
      transition={open ? { duration: 0.9, ease: EASE } : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* inside of the envelope */}
      <div className="absolute inset-0 rounded-md bg-[#e9c6cf] shadow-[var(--shadow-card)]" />

      {/* the card inside */}
      <motion.div
        aria-hidden="true"
        className="paper absolute inset-x-[7%] bottom-[5%] top-[7%] z-[2] flex flex-col items-center justify-center rounded-sm shadow-[0_2px_8px_rgb(89_70_74/0.15)]"
        initial={false}
        animate={open ? { y: '-46%' } : { y: '0%' }}
        transition={{ delay: 0.85, duration: 1, ease: EASE }}
      >
        <span className="eyebrow !text-[0.6875rem]">just for you</span>
        <Divider className="!h-4 !w-24" />
        <span className="font-serif text-lg italic text-rose-deep">with all my love</span>
      </motion.div>

      {/* front pocket */}
      <div className="absolute inset-0 z-[3] drop-shadow-[0_-1px_1px_rgb(89_70_74/0.08)]">
        <div
          className="h-full w-full rounded-md"
          style={{
            clipPath: 'polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)',
            background: 'linear-gradient(165deg, #f7e4e8 0%, #f1d2d9 60%, #ecc8d1 100%)',
          }}
        />
      </div>

      {/* flap: folds up and tucks behind the card once it passes vertical */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[58%] origin-top drop-shadow-[0_2px_2px_rgb(89_70_74/0.14)]"
        // z-index flips via CSS at the flap's half-way point (edge-on), so the card never shows through early
        style={{ zIndex: open ? 1 : 4, transition: open ? 'z-index 0s linear 0.75s' : 'none' }}
        initial={false}
        animate={{ rotateX: open ? 180 : 0 }}
        transition={{ delay: 0.35, duration: 0.8, ease: 'easeInOut' }}
      >
        <div
          className="h-full w-full"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', background: 'linear-gradient(180deg, #fbeef1, #f2d6dd)' }}
        />
      </motion.div>

      {/* satin ribbon */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-[54%] z-[5] h-[10%] -translate-y-1/2 shadow-[0_2px_4px_rgb(89_70_74/0.18)]"
        style={{ background: 'linear-gradient(180deg, #d79aaa 0%, #c98798 45%, #b9778a 100%)' }}
        initial={false}
        animate={open ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.4, ease: 'easeIn' }}
      >
        <div className="absolute inset-x-0 top-[22%] h-px bg-white/35" />
      </motion.div>

      {/* gold wax seal */}
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-[54%] z-[6] -ml-7 -mt-7 h-14 w-14"
        initial={false}
        animate={open ? { scale: 1.25, opacity: 0, y: -16 } : { scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: open ? 0.15 : 0, duration: 0.45, ease: EASE }}
      >
        <WaxSeal />
      </motion.div>
    </motion.div>
  );
}

export default function Invitation() {
  const { next } = useExperience();
  const [open, setOpen] = useState(false);
  const headingRef = useFocusOnMount();

  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(next, OPEN_MS);
    return () => clearTimeout(timer);
  }, [open, next]);

  const rise = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 1, ease: EASE },
  });

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,#fbe9ee_0%,transparent_65%)] -mx-[env(safe-area-inset-left)] px-[calc(env(safe-area-inset-left)+1.5rem)] pb-6 pt-[calc(env(safe-area-inset-top)+4rem)] text-center sm:pb-14 sm:pt-20">
      <FloatingPetals count={14} />
      <FloralSprig className="pointer-events-none absolute -left-4 -top-4 w-32 opacity-70 sm:w-44" />
      <FloralSprig className="pointer-events-none absolute -bottom-4 -right-4 w-32 rotate-180 opacity-70 sm:w-44" />

      <motion.p className="eyebrow max-w-[19rem] text-balance sm:max-w-none" {...rise(0.1)}>
        {tagline}
      </motion.p>
      <motion.h1
        ref={headingRef}
        id="chapter-heading"
        tabIndex={-1}
        className="mt-[2svh] text-balance font-serif text-[clamp(2.25rem,7svh,3rem)] font-medium italic leading-[1.05] text-cocoa outline-none sm:mt-4 sm:text-6xl md:text-7xl"
        {...rise(0.25)}
      >
        {opening.title}
      </motion.h1>
      <motion.div {...rise(0.4)}>
        <Divider className="mx-auto mt-[2svh] sm:mt-5" />
      </motion.div>

      <motion.div className="mt-[3svh] w-full sm:mt-10" {...rise(0.55)}>
        <Envelope open={open} />
      </motion.div>

      <motion.p className="mt-[3svh] max-w-xs text-balance font-serif text-xl italic leading-snug text-cocoa-soft sm:mt-12 sm:max-w-sm sm:text-2xl" {...rise(0.75)}>
        {opening.message}
      </motion.p>
      <motion.div className="mt-[3svh] sm:mt-8" {...rise(0.9)}>
        <button type="button" className="btn-primary" onClick={() => setOpen(true)} disabled={open}>
          {opening.buttonLabel}
        </button>
      </motion.div>
    </section>
  );
}
