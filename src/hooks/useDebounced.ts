import { useEffect, useState } from 'react';

const DELAY_MS = 300;

// Keeps a search box from sending a request per keystroke.
function useDebounced<T>(value: T) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), DELAY_MS);
    return () => clearTimeout(timer);
  }, [value]);

  return debounced;
}

export default useDebounced;
