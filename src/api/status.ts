// Status symbols are unique and safe against backend string collisions.
const API_STATUS_IDLE: unique symbol = Symbol('idle');
const API_STATUS_LOADING: unique symbol = Symbol('loading');
const API_STATUS_OFFLINE: unique symbol = Symbol('offline');
const API_STATUS_FATAL: unique symbol = Symbol('fatal');
const API_STATUS_FAILED: unique symbol = Symbol('failed');
const API_STATUS_SUCCESS: unique symbol = Symbol('success');
const API_STATUS_BLOCKED: unique symbol = Symbol('blocked');
const API_STATUS_ACCOUNT_BANNED: unique symbol = Symbol('accountBanned');
const API_STATUS_CASE_DELETED: unique symbol = Symbol('caseDeleted');
const API_STATUS_DISCUSSION_DELETED: unique symbol =
  Symbol('discussionDeleted');

const APIStatus = {
  idle: API_STATUS_IDLE,
  loading: API_STATUS_LOADING,
  offline: API_STATUS_OFFLINE,
  fatal: API_STATUS_FATAL,
  failed: API_STATUS_FAILED,
  success: API_STATUS_SUCCESS,
  blocked: API_STATUS_BLOCKED,
  accountBanned: API_STATUS_ACCOUNT_BANNED,
  caseDeleted: API_STATUS_CASE_DELETED,
  discussionDeleted: API_STATUS_DISCUSSION_DELETED,
} as const;

type APIStatusValue =
  | typeof API_STATUS_IDLE
  | typeof API_STATUS_LOADING
  | typeof API_STATUS_OFFLINE
  | typeof API_STATUS_FATAL
  | typeof API_STATUS_FAILED
  | typeof API_STATUS_SUCCESS
  | typeof API_STATUS_BLOCKED
  | typeof API_STATUS_ACCOUNT_BANNED
  | typeof API_STATUS_CASE_DELETED
  | typeof API_STATUS_DISCUSSION_DELETED;

export default APIStatus;
export type { APIStatusValue };
