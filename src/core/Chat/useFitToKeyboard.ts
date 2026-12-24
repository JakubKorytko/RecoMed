import { useEffect } from 'react';
import { Platform } from 'react-native';

const TEXT_FIELDS = 'input, textarea';
const BUTTONS = 'button, [role="button"], [tabindex="0"]';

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

    const isTyping = () => document.activeElement?.matches(TEXT_FIELDS);

    const fit = () => {
      // iOS shrinks innerHeight with the keyboard, so a focused field is the signal. Pinch zoom is left alone.
      // A phone held sideways can report no visible height at all.
      if (!isTyping() || viewport.scale > 1.01 || viewport.height <= 0)
        return resize('');
      resize(`${viewport.height}px`);
      window.scrollTo(0, 0);
    };

    // Losing focus moves the layout before the tap lands, so a button press leaves the field focused.
    const keepFocus = (event: MouseEvent) => {
      const { target } = event;
      if (!isTyping() || !(target instanceof Element)) return;
      if (!target.matches(TEXT_FIELDS) && target.closest(BUTTONS))
        event.preventDefault();
    };

    viewport.addEventListener('resize', fit);
    viewport.addEventListener('scroll', fit);
    document.addEventListener('focusin', fit);
    document.addEventListener('focusout', fit);
    document.addEventListener('mousedown', keepFocus, true);

    return () => {
      viewport.removeEventListener('resize', fit);
      viewport.removeEventListener('scroll', fit);
      document.removeEventListener('focusin', fit);
      document.removeEventListener('focusout', fit);
      document.removeEventListener('mousedown', keepFocus, true);
      resize('');
    };
  }, []);
}

export default useFitToKeyboard;
