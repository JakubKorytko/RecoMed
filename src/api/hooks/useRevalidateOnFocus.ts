import { usePathname } from 'expo-router';
import { useEffect, useLayoutEffect, useRef } from 'react';
import DataPreserve from '@api/helpers/fetchedDataPreserve';

type RevalidateFn = () => void | Promise<void>;

/**
 * Silently revalidates API hooks when the user navigates to one of the given routes.
 * Skips during navigation preserve. Prefer over calling `refresh()` on focus.
 */
function useRevalidateOnFocus(
  routes: readonly string[],
  ...revalidators: RevalidateFn[]
): void {
  const pathname = usePathname();
  // eslint-disable-next-line no-restricted-syntax -- useAPI revalidate fns are unstable; ref keeps focus effect deps minimal
  const revalidatorsRef = useRef(revalidators);

  useLayoutEffect(() => {
    revalidatorsRef.current = revalidators;
  });

  useEffect(() => {
    if (!routes.includes(pathname)) {
      return;
    }
    if (DataPreserve.shouldSuppressMountRefetch()) {
      return;
    }
    for (const revalidate of revalidatorsRef.current) {
      void revalidate();
    }
  }, [pathname, routes]);
}

export default useRevalidateOnFocus;
