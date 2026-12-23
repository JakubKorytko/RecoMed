import { useEffect, useState } from 'react';

const DISARM_MS = 5000;

/** The first press arms the button, a second one within the window runs the action. */
function useConfirmPress(action: () => void) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const timer = setTimeout(() => setArmed(false), DISARM_MS);
    return () => clearTimeout(timer);
  }, [armed]);

  const press = () => {
    setArmed(!armed);
    if (armed) action();
  };

  return { armed, press };
}

export default useConfirmPress;
