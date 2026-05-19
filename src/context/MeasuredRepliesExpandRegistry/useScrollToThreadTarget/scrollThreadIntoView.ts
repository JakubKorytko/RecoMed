import type { ScrollThreadIntoViewProps } from './types';
import type { View } from 'react-native';

const MAX_LAYOUT_RETRIES = 4;
const LAYOUT_RETRY_MS = 100;

const scrollThreadIntoView = ({
  scrollView,
  getScrollOffset,
  threadRoot,
  onDone,
  offset = 12,
}: ScrollThreadIntoViewProps) => {
  let cancelled = false;

  const attempt = (tryIndex: number) => {
    if (cancelled) {
      return;
    }

    // eslint-disable-next-line max-params -- the callback is not defined by this project
    threadRoot.measureInWindow((_threadX, threadY, _threadW, threadHeight) => {
      if (cancelled) {
        return;
      }

      if (threadHeight === 0 && tryIndex < MAX_LAYOUT_RETRIES) {
        setTimeout(() => attempt(tryIndex + 1), LAYOUT_RETRY_MS);
        return;
      }

      (scrollView as unknown as View).measureInWindow((_scrollX, scrollY) => {
        if (cancelled) {
          return;
        }

        const contentY = getScrollOffset() + (threadY - scrollY);
        scrollView.scrollTo({
          y: Math.max(0, contentY - offset),
          animated: true,
        });
        onDone();
      });
    });
  };

  attempt(0);

  return () => {
    cancelled = true;
  };
};

export default scrollThreadIntoView;
