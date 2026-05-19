import { useEffect } from 'react';
import DataPreserve from '@api/helpers/fetchedDataPreserve';
import type { FetchedDataRegistration } from '@api/types/internal.types';

function useRegisterFetchedData({
  instanceId,
  api,
  paramsKey,
  snapshot,
}: FetchedDataRegistration): void {
  DataPreserve.registerFetchedData(instanceId, {
    api,
    paramsKey,
    value: snapshot.value,
    status: snapshot.status,
  });

  useEffect(
    () => () => {
      DataPreserve.unregisterFetchedData(instanceId);
    },
    [instanceId],
  );
}

export default useRegisterFetchedData;
