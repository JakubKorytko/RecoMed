import type { DataPreserve } from '@api';

/** `true` = preserve all mounted API hooks; array = preserve only these API keys. */
type AppRouterNavigateOptions = {
  keepFetchedData?: DataPreserve.KeepFetchedDataOption;
};

export type { AppRouterNavigateOptions };
