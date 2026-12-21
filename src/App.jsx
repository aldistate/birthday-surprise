import { Suspense, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ExperienceProvider, useExperience } from './context/ExperienceContext';
import { CHAPTERS } from './chapters';
import ChapterErrorBoundary from './components/ChapterErrorBoundary';
import ChapterNav from './components/ChapterNav';
import MusicToggle from './components/MusicToggle';
import { MusicProvider } from './context/MusicContext';
import { birthdayContent } from './data/birthday-content';

function Chapters() {
  const { chapter } = useExperience();
  const { Component, title } = CHAPTERS[chapter];

  useEffect(() => {
    CHAPTERS[chapter + 1]?.load().catch(() => {}); // warm the next chapter; if it fails, opening it shows the error page
  }, [chapter]);

  return (
    <>
      <MusicToggle />
      <main>
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div
            key={chapter}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.4, ease: 'easeIn' } }}
          >
            <ChapterErrorBoundary>
              <Suspense fallback={<div className="min-h-dvh" />}>
                <Component number={chapter + 1} title={title} />
              </Suspense>
            </ChapterErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>
      {chapter > 0 && <ChapterNav />}
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider src={birthdayContent.music.src} volume={birthdayContent.music.volume}>
        <ExperienceProvider total={CHAPTERS.length}>
          <Chapters />
        </ExperienceProvider>
      </MusicProvider>
    </MotionConfig>
  );
}
