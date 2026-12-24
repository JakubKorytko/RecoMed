import { useEffect } from 'react';
import { Platform } from 'react-native';

const KEYBOARD_MIN_PX = 150;

// A mobile browser scrolls the whole page under its keyboard, so the page is sized to what stays visible.
function useFitToKeyboard() {
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const viewport = window.visualViewport;
    if (!viewport) return;

    const restore = () => {
      document.body.style.height = '';
    };

    const fit = () => {
      const covered = window.innerHeight - viewport.height;
      // Pinch zoom also shrinks the visual viewport.
      if (viewport.scale > 1.01 || covered < KEYBOARD_MIN_PX) {
        restore();
        return;
      }
      document.body.style.height = `${viewport.height}px`;
      window.scrollTo(0, 0);
    };

    viewport.addEventListener('resize', fit);
    viewport.addEventListener('scroll', fit);

    return () => {
      viewport.removeEventListener('resize', fit);
      viewport.removeEventListener('scroll', fit);
      restore();
    };
  }, []);
}

export default useFitToKeyboard;
