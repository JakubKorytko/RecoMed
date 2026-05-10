import { useEffect } from 'react';
import type { Alphanumeric } from 'type-fest';

type ShortcutKey = 'ctrl' | 'cmd' | 'meta' | 'shift' | 'alt' | Alphanumeric;

type Shortcut = ShortcutKey | ShortcutKey[];

function useShortcut(keys: Shortcut, callback: (event: KeyboardEvent) => void) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const keyList = Array.isArray(keys) ? keys : [keys];

      const matched = keyList.every((key) => {
        switch (key.toLowerCase()) {
          case 'ctrl':
            return e.ctrlKey;

          case 'cmd':
          case 'meta':
            return e.metaKey;

          case 'shift':
            return e.shiftKey;

          case 'alt':
            return e.altKey;

          default:
            return e.key.toLowerCase() === key.toLowerCase();
        }
      });

      if (matched) {
        e.preventDefault();
        callback(e);
      }
    };

    window.addEventListener('keydown', handler);

    return () => {
      window.removeEventListener('keydown', handler);
    };
  }, [keys, callback]);
}

export default useShortcut;
