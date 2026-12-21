import { Music2, Pause } from 'lucide-react';
import { useMusic } from '../context/MusicContext';

export default function MusicToggle() {
  const { status, toggle } = useMusic();
  if (status === 'unavailable') return null;
  const playing = status === 'playing';

  return (
    <button
      type="button"
      data-music-toggle
      onClick={toggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-50 flex h-11 items-center gap-2 rounded-full border border-gold/40 bg-cream/85 px-3.5 text-cocoa shadow-[var(--shadow-soft)] backdrop-blur-md transition-colors hover:bg-blush/80"
    >
      {playing ? <Pause aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} /> : <Music2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />}
      <span aria-hidden="true" className="flex h-3.5 items-end gap-[3px]">
        {[0, 0.25, 0.5].map((delay) => (
          <span
            key={delay}
            className={`w-[2px] rounded-full bg-gold-deep ${playing ? 'eq-bar h-full' : 'h-1/3 opacity-60'}`}
            style={playing ? { animationDelay: `${delay}s` } : undefined}
          />
        ))}
      </span>
    </button>
  );
}
