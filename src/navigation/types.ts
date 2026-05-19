import type { KeepFetchedDataOption } from '@api';

/** `true` = preserve all mounted API hooks; array = preserve only these API keys. */
type AppRouterNavigateOptions = {
  keepFetchedData?: KeepFetchedDataOption;
};

export type { AppRouterNavigateOptions };
