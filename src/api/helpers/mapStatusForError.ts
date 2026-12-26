import APIStatus from '@api/APIStatus';
import type { APIStatusValue } from '@api/APIStatus';
import type { APIMethods } from '@api/types/internal.types';
import type { APIResult } from '@api/types/apiTypes';

const getErrorCode = (error: unknown) => {
  if (!error || typeof error !== 'object') return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === 'string' ? code : undefined;
};

const mapStatusForError = <const T extends keyof APIMethods>(
  api: T,
  result: APIResult<T>,
): APIStatusValue => {
  if (result.status !== APIStatus.failed) {
    return result.status;
  }

  // Signed out, a view has nothing to report while the app moves to the login screen.
  if (result.error === 'Authentication required') {
    return APIStatus.idle;
  }

  const code = getErrorCode(result.error);

  if (code === 'account_banned' && api === 'user$getUserById') {
    return APIStatus.accountBanned;
  }

  if (code === 'profile_blocked' && api === 'user$getUserById') {
    return APIStatus.blocked;
  }

  if (code === 'case_deleted' && api === 'cases$getCaseById') {
    return APIStatus.caseDeleted;
  }

  if (code === 'case_blocked' && api === 'cases$getCaseById') {
    return APIStatus.blocked;
  }

  if (
    code === 'discussion_deleted' &&
    api === 'discussions$getDiscussionById'
  ) {
    return APIStatus.discussionDeleted;
  }

  if (
    code === 'discussion_blocked' &&
    api === 'discussions$getDiscussionById'
  ) {
    return APIStatus.blocked;
  }

  return result.status;
};

export default mapStatusForError;
