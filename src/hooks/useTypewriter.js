import { useEffect, useState } from 'react';

// Long letters type faster rather than taking minutes: at most ~900 ticks.
const MAX_TICKS = 900;

export function useTypewriter(text, { speed = 30, enabled = true } = {}) {
  const [count, setCount] = useState(enabled ? 0 : text.length);
  const done = count >= text.length;

  useEffect(() => {
    if (done) return undefined;
    const step = Math.max(1, Math.ceil(text.length / MAX_TICKS));
    const id = setInterval(() => setCount((c) => Math.min(text.length, c + step)), speed);
    return () => clearInterval(id);
  }, [done, text, speed]);

  return { shown: text.slice(0, count), done, skip: () => setCount(text.length) };
}
