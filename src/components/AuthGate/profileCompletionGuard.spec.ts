import {
  PROFILE_COMPLETION_ROUTE,
  getProfileCompletionRedirect,
} from './profileCompletionGuard';

const assertEqual = (actual: string | null, expected: string | null) => {
  if (actual !== expected) {
    throw new Error(`Expected "${expected}" but received "${actual}"`);
  }
};

assertEqual(
  getProfileCompletionRedirect({
    pathname: '/(tabs)',
    isAuthRoute: false,
    isProfileComplete: false,
  }),
  PROFILE_COMPLETION_ROUTE,
);

assertEqual(
  getProfileCompletionRedirect({
    pathname: PROFILE_COMPLETION_ROUTE,
    isAuthRoute: false,
    isProfileComplete: true,
  }),
  '/(tabs)',
);

assertEqual(
  getProfileCompletionRedirect({
    pathname: '/auth/login',
    isAuthRoute: true,
    isProfileComplete: false,
  }),
  null,
);
