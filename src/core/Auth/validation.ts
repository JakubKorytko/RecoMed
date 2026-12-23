import type { RequiredFieldSpec } from '#app/Auth/types';

function buildRequiredFieldErrors<T extends string>(
  fields: readonly RequiredFieldSpec<T>[],
): Partial<Record<T, string>> {
  const nextErrors: Partial<Record<T, string>> = {};

  fields.forEach(({ key, value, message }) => {
    if (!value.trim()) {
      nextErrors[key] = message;
    }
  });

  return nextErrors;
}

/** The part of the server password rules that can be checked before sending. */
function isStrongEnough(password: string) {
  return password.length >= 8 && !/^\d+$/.test(password);
}

export { isStrongEnough, buildRequiredFieldErrors };
