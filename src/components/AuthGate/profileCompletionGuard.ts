import type { GuardArgs } from './types';

const PROFILE_COMPLETION_ROUTE = '/auth/complete-profile' as const;

const RECOVERY_CODE_ROUTE = '/auth/recovery-code' as const;

const getProfileCompletionRedirect = ({
  pathname,
  isAuthRoute,
  isProfileComplete,
  needsRecoveryCode,
}: GuardArgs) => {
  if (isProfileComplete === undefined) return null;

  // The code comes before the profile, so that neither gate bounces the other.
  if (needsRecoveryCode) {
    return isAuthRoute || pathname === RECOVERY_CODE_ROUTE
      ? null
      : RECOVERY_CODE_ROUTE;
  }
  if (pathname === RECOVERY_CODE_ROUTE) {
    return '/(tabs)' as const;
  }

  if (
    !isProfileComplete &&
    !isAuthRoute &&
    pathname !== PROFILE_COMPLETION_ROUTE
  ) {
    return PROFILE_COMPLETION_ROUTE;
  }

  if (isProfileComplete && pathname === PROFILE_COMPLETION_ROUTE) {
    return '/(tabs)' as const;
  }

  return null;
};

export { PROFILE_COMPLETION_ROUTE, getProfileCompletionRedirect };
