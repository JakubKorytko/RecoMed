import type { GuardArgs } from './types';

const PROFILE_COMPLETION_ROUTE = '/auth/complete-profile' as const;

const getProfileCompletionRedirect = ({
  pathname,
  isAuthRoute,
  isProfileComplete,
  needsRecoveryCode,
}: GuardArgs) => {
  if (isProfileComplete === undefined) return null;

  // The recovery code overlay comes first, so no profile redirect runs under it.
  if (needsRecoveryCode) return null;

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
