import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Dimensions } from 'react-native';
import { getResponsiveLayout } from '@src/theme/breakpoints';
import type { APITypes } from '@api';

let draft: APITypes.Drugs.DrugInfo[] = [];

/** The picked drugs survive the panel closing only when the layout changed. */
function useDrugDraft(isWide: boolean) {
  const [drugs, setDrugs] = useState<APITypes.Drugs.DrugInfo[]>(() => draft);
  // eslint-disable-next-line no-restricted-syntax -- Read by the unmount cleanup only
  const latest = useRef({ drugs, isWide });
  useLayoutEffect(() => {
    latest.current = { drugs, isWide };
  });
  useEffect(
    () => () => {
      const { width } = Dimensions.get('window');
      const wideNow = getResponsiveLayout(width) === 'wide';
      draft = wideNow === latest.current.isWide ? [] : latest.current.drugs;
    },
    [],
  );

  return [drugs, setDrugs] as const;
}

export default useDrugDraft;
