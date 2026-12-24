import { useEffect } from 'react';
import { Platform } from 'react-native';

const TEXT_FIELDS = 'input, textarea';

// A mobile browser scrolls the whole page under its keyboard, so the page is sized to what stays visible.
function useFitToKeyboard() {
  useEffect(() => {
    if (Platform.OS !== 'web' || navigator.maxTouchPoints === 0) return;
    const viewport = window.visualViewport;
    if (!viewport) return;
    const pages = [document.documentElement, document.body];

    const resize = (height: string) => {
      for (const page of pages) page.style.height = height;
    };

    const fit = () => {
      // iOS shrinks innerHeight with the keyboard, so a focused field is the signal. Pinch zoom is left alone.
      if (
        !document.activeElement?.matches(TEXT_FIELDS) ||
        viewport.scale > 1.01
      )
        return resize('');
      resize(`${viewport.height}px`);
      window.scrollTo(0, 0);
    };

    viewport.addEventListener('resize', fit);
    viewport.addEventListener('scroll', fit);
    document.addEventListener('focusin', fit);
    document.addEventListener('focusout', fit);

    return () => {
      viewport.removeEventListener('resize', fit);
      viewport.removeEventListener('scroll', fit);
      document.removeEventListener('focusin', fit);
      document.removeEventListener('focusout', fit);
      resize('');
    };
  }, []);
}

export default useFitToKeyboard;
