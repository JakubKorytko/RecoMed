import { shouldShowReputationSurfaces } from '@src/utils/featureFlags';
import type { Refs } from '@src/refs';

const FILTER_KEYS = [
  'all',
  'cardiology',
  'neurology',
  'oncology',
  'pediatrics',
  'surgery',
  'radiology',
] as const;

const SORT_OPTIONS: Refs['sort']['physician'][] = shouldShowReputationSurfaces()
  ? ['reputation', 'name', 'online']
  : ['name'];

export { FILTER_KEYS, SORT_OPTIONS };
