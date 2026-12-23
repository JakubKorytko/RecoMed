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
function checkPassword(password: string) {
  return {
    length: password.length >= 8,
    upper: password !== password.toLowerCase(),
    lower: password !== password.toUpperCase(),
    digit: /\d/.test(password),
    special: Array.from(password).some(
      (char) => char.toLowerCase() === char.toUpperCase() && !/\d/.test(char),
    ),
  };
}

const isStrongEnough = (password: string) =>
  Object.values(checkPassword(password)).every(Boolean);

export { checkPassword, isStrongEnough, buildRequiredFieldErrors };
