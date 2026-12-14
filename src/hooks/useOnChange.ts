import { useState } from 'react';

/**
 * Runs `onChange` during render when a dependency changes, so dependent state never paints stale.
 * `onChange` may only set state of the calling component, and every dependency must keep its identity.
 */
function useOnChange(
  deps: readonly unknown[],
  onChange: () => void,
  { skipMount = false } = {},
) {
  const [seen, setSeen] = useState<readonly unknown[] | null>(() =>
    skipMount ? deps : null,
  );
  if (seen && deps.every((dep, index) => Object.is(dep, seen[index]))) return;
  setSeen(deps);
  onChange();
}

export default useOnChange;
