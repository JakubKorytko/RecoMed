import { useEffect, useState } from 'react';

/** Keys whose entrance cascade already played during this app session. */
const playedKeys = new Set<string>();

/** True only for the first mount of the given key in a session. */
function useCascadeOnce(key: string): boolean {
  const [shouldPlay] = useState(() => !playedKeys.has(key));

  useEffect(() => {
    playedKeys.add(key);
  }, [key]);

  return shouldPlay;
}

export default useCascadeOnce;
