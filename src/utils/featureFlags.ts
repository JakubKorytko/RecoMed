const parseBooleanFlag = (value: unknown, defaultValue = false) => {
  if (typeof value !== 'string') {
    return defaultValue;
  }
  const normalized = value.trim().toLowerCase();
  if (
    normalized === '1' ||
    normalized === 'true' ||
    normalized === 'yes' ||
    normalized === 'on'
  ) {
    return true;
  }
  if (
    normalized === '0' ||
    normalized === 'false' ||
    normalized === 'no' ||
    normalized === 'off'
  ) {
    return false;
  }
  return defaultValue;
};

/** Staging/production: hide self-service registration (unset -> enabled in local dev). */
const isRegistrationEnabled = () =>
  parseBooleanFlag(process.env.EXPO_PUBLIC_REGISTRATION_ENABLED, true);

/** Staging/production: hide forgot-password on login (unset -> enabled in local dev). */
const isPasswordResetEnabled = () =>
  parseBooleanFlag(process.env.EXPO_PUBLIC_PASSWORD_RESET_ENABLED, true);

/** Public demo: one-click sign-in, a private sandbox per visitor and no mail. */
const isDemo = () => parseBooleanFlag(process.env.EXPO_PUBLIC_DEMO, false);

export {
  parseBooleanFlag,
  isRegistrationEnabled,
  isPasswordResetEnabled,
  isDemo,
};
