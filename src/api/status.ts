// Status symbols are unique and safe against backend string collisions.
const API_STATUS_IDLE: unique symbol = Symbol('idle');
const API_STATUS_LOADING: unique symbol = Symbol('loading');
const API_STATUS_OFFLINE: unique symbol = Symbol('offline');
const API_STATUS_FATAL: unique symbol = Symbol('fatal');
const API_STATUS_FAILED: unique symbol = Symbol('failed');
const API_STATUS_SUCCESS: unique symbol = Symbol('success');

const APIStatus = {
  idle: API_STATUS_IDLE,
  loading: API_STATUS_LOADING,
  offline: API_STATUS_OFFLINE,
  fatal: API_STATUS_FATAL,
  failed: API_STATUS_FAILED,
  success: API_STATUS_SUCCESS,
} as const;

type APIStatusValue =
  | typeof API_STATUS_IDLE
  | typeof API_STATUS_LOADING
  | typeof API_STATUS_OFFLINE
  | typeof API_STATUS_FATAL
  | typeof API_STATUS_FAILED
  | typeof API_STATUS_SUCCESS;

export default APIStatus;
export type { APIStatusValue };
