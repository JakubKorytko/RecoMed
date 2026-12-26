import { Platform } from 'react-native';
import { useRouter as useExpoRouter } from 'expo-router';
import { DataPreserve } from '@api';
import type { Href, ImperativeRouter } from 'expo-router';
import type { AppRouterNavigateOptions } from './types';

type AppRouter = Omit<ImperativeRouter, 'push' | 'replace'> & {
  push: (href: Href, options?: AppRouterNavigateOptions) => void;
  replace: (href: Href, options?: AppRouterNavigateOptions) => void;
};

/** A focused control on a screen that gets aria-hidden draws a browser warning on web. */
function releaseFocus() {
  if (Platform.OS !== 'web') return;
  (document.activeElement as HTMLElement | null)?.blur();
}

function useAppRouter(): AppRouter {
  const router = useExpoRouter();

  const applyPreserveOptions = (options?: AppRouterNavigateOptions) => {
    const keepFetchedData = options?.keepFetchedData;
    if (keepFetchedData === undefined) {
      DataPreserve.clearPendingPreserve();
      return;
    }
    DataPreserve.schedulePreserve(keepFetchedData);
  };

  const push: AppRouter['push'] = (href, options) => {
    applyPreserveOptions(options);
    releaseFocus();
    router.push(href);
  };

  const replace: AppRouter['replace'] = (href, options) => {
    applyPreserveOptions(options);
    releaseFocus();
    router.replace(href);
  };

  return {
    ...router,
    push,
    replace,
    back: () => {
      releaseFocus();
      router.back();
    },
  };
}

export default useAppRouter;
export type { AppRouter };
