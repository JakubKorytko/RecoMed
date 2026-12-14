import {
  PROFILE_COMPLETION_ROUTE,
  getProfileCompletionRedirect,
} from './profileCompletionGuard';

it('sends an incomplete profile to the completion screen', () => {
  expect(
    getProfileCompletionRedirect({
      pathname: '/(tabs)',
      isAuthRoute: false,
      isProfileComplete: false,
    }),
  ).toBe(PROFILE_COMPLETION_ROUTE);
});

it('leaves the completion screen once the profile is complete', () => {
  expect(
    getProfileCompletionRedirect({
      pathname: PROFILE_COMPLETION_ROUTE,
      isAuthRoute: false,
      isProfileComplete: true,
    }),
  ).toBe('/(tabs)');
});

it('does not redirect on auth routes', () => {
  expect(
    getProfileCompletionRedirect({
      pathname: '/auth/login',
      isAuthRoute: true,
      isProfileComplete: false,
    }),
  ).toBe(null);
});
