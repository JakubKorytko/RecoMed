import { useEffect } from 'react';
import {
  registerFetchedData,
  unregisterFetchedData,
} from './fetchedDataPreserve';
import type { FetchedDataRegistration } from './internal.types';

function useRegisterFetchedData({
  instanceId,
  api,
  paramsKey,
  snapshot,
}: FetchedDataRegistration): void {
  registerFetchedData(instanceId, {
    api,
    paramsKey,
    value: snapshot.value,
    status: snapshot.status,
  });

  useEffect(
    () => () => {
      unregisterFetchedData(instanceId);
    },
    [instanceId],
  );
}

export default useRegisterFetchedData;
