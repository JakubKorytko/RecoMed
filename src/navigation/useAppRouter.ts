import { useRouter as useExpoRouter } from 'expo-router';
import { DataPreserve } from '@api';
import type { Href, ImperativeRouter } from 'expo-router';
import type { AppRouterNavigateOptions } from './types';

type AppRouter = Omit<ImperativeRouter, 'push' | 'replace'> & {
  push: (href: Href, options?: AppRouterNavigateOptions) => void;
  replace: (href: Href, options?: AppRouterNavigateOptions) => void;
};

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
    router.push(href);
  };

  const replace: AppRouter['replace'] = (href, options) => {
    applyPreserveOptions(options);
    router.replace(href);
  };

  return {
    ...router,
    push,
    replace,
  };
}

export default useAppRouter;
