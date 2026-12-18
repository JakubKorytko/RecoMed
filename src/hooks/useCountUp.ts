import { useEffect, useState } from 'react';

const COUNT_UP_MS = 700;

/** Keys that already played their count-up during this app session. */
const playedKeys = new Set<string>();

/** Counts from 0 to target once per session for the given key, then follows the target. */
function useCountUp(target: number, key: string): number {
  const [animated, setAnimated] = useState(0);
  const alreadyPlayed = playedKeys.has(key);

  useEffect(() => {
    if (alreadyPlayed || target <= 0) return undefined;

    const start = Date.now();
    const id = setInterval(() => {
      const progress = Math.min((Date.now() - start) / COUNT_UP_MS, 1);
      const eased = 1 - (1 - progress) ** 3;
      setAnimated(Math.round(target * eased));
      if (progress >= 1) {
        playedKeys.add(key);
        clearInterval(id);
      }
    }, 16);

    return () => clearInterval(id);
  }, [alreadyPlayed, target, key]);

  return alreadyPlayed ? target : animated;
}

export default useCountUp;
