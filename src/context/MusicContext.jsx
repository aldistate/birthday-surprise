import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const MusicContext = createContext({ status: 'unavailable', toggle() {} });
const MUSIC_OFF_KEY = 'alwmfy:music-off';

const storage = {
  isOff: () => {
    try {
      return localStorage.getItem(MUSIC_OFF_KEY) === '1';
    } catch {
      return false;
    }
  },
  setOff: (off) => {
    try {
      if (off) localStorage.setItem(MUSIC_OFF_KEY, '1');
      else localStorage.removeItem(MUSIC_OFF_KEY);
    } catch {
      /* ignore */
    }
  },
};

// One <audio> for the whole visit, so the song never restarts between chapters.
export function MusicProvider({ src, volume = 0.35, children }) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState(src ? 'idle' : 'unavailable');

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    // Browsers reject play() without a user gesture or when the file is missing; the site carries on silently.
    Promise.resolve(audio.play()).catch(() => setStatus((s) => (s === 'unavailable' ? s : 'paused')));
  }, [volume]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      storage.setOff(false);
      play();
    } else {
      storage.setOff(true);
      audio.pause();
    }
  }, [play]);

  // Autoplay is blocked until the first real interaction, so start on her first tap or key press.
  useEffect(() => {
    if (!src) return undefined;
    const events = ['click', 'keydown'];
    const onFirstGesture = (event) => {
      events.forEach((e) => document.removeEventListener(e, onFirstGesture, true));
      if (event.target.closest?.('[data-music-toggle]') || storage.isOff()) return;
      play();
    };
    events.forEach((e) => document.addEventListener(e, onFirstGesture, true));
    return () => events.forEach((e) => document.removeEventListener(e, onFirstGesture, true));
  }, [src, play]);

  // iPhones keep the song playing after she leaves Safari, so rest until she returns.
  useEffect(() => {
    let resume = false;
    const onVisibilityChange = () => {
      const audio = audioRef.current;
      if (document.hidden) {
        resume = Boolean(audio && !audio.paused);
        if (resume) audio.pause();
      } else if (resume) {
        resume = false;
        play();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [play]);

  const value = useMemo(() => ({ status, toggle }), [status, toggle]);

  return (
    <MusicContext.Provider value={value}>
      {src && (
        <audio
          ref={audioRef}
          src={src}
          loop
          preload="none"
          onPlay={() => setStatus('playing')}
          onPause={() => setStatus((s) => (s === 'unavailable' ? s : 'paused'))}
          onError={() => setStatus('unavailable')}
        />
      )}
      {children}
    </MusicContext.Provider>
  );
}

export const useMusic = () => useContext(MusicContext);
