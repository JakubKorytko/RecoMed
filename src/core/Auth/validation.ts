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

// eslint-disable-next-line import/prefer-default-export
export { buildRequiredFieldErrors };
