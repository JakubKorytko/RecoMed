type GuardArgs = {
  pathname: string;
  isAuthRoute: boolean;
  isProfileComplete: boolean | undefined;
};

const PROFILE_COMPLETION_ROUTE = '/auth/complete-profile' as const;

const getProfileCompletionRedirect = ({
  pathname,
  isAuthRoute,
  isProfileComplete,
}: GuardArgs) => {
  if (isProfileComplete === undefined) return null;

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
