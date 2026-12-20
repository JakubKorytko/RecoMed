import {
  isPasswordResetEnabled,
  isRegistrationEnabled,
  parseBooleanFlag,
} from './featureFlags';

it('parses boolean flags with a default', () => {
  expect(parseBooleanFlag(undefined)).toBe(false);
  expect(parseBooleanFlag('true')).toBe(true);
  expect(parseBooleanFlag('TRUE')).toBe(true);
  expect(parseBooleanFlag('1')).toBe(true);
  expect(parseBooleanFlag('false', true)).toBe(false);
  expect(parseBooleanFlag('0')).toBe(false);
  expect(parseBooleanFlag(undefined, true)).toBe(true);
  expect(parseBooleanFlag('invalid', true)).toBe(true);
  expect(parseBooleanFlag('invalid', false)).toBe(false);
});

it('keeps auth screens enabled by default', () => {
  expect(isRegistrationEnabled()).toBe(true);
  expect(isPasswordResetEnabled()).toBe(true);
});
