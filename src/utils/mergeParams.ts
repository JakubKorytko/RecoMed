type LooseSearchParams = Record<string, string | string[] | undefined>;

type MergeParamsOptions = {
  /** When set, only these keys are copied from `sources`. Overrides may set any key. */
  keys?: readonly string[];
};

function isPresentParamValue(
  value: string | string[] | undefined,
): value is string | string[] {
  return value !== undefined && value !== '';
}

function pickParams(
  source: LooseSearchParams,
  keys?: readonly string[],
): LooseSearchParams {
  const keySet = keys ? new Set(keys) : null;
  const out: LooseSearchParams = {};

  for (const key of Object.keys(source)) {
    if (keySet && !keySet.has(key)) {
      continue;
    }
    const value = source[key];
    if (!isPresentParamValue(value)) {
      continue;
    }
    if (typeof value === 'string' || Array.isArray(value)) {
      out[key] = value;
    }
  }

  return out;
}

/**
 * Merges router search params: `sources` (in order) then `overrides`.
 * Pass `undefined` or `''` in `overrides` to remove a key.
 */
function mergeParams(
  overrides: LooseSearchParams,
  options: MergeParamsOptions = {},
  ...sources: readonly LooseSearchParams[]
): Record<string, string | string[]> {
  const base: Record<string, string | string[]> = {};

  for (const src of sources) {
    Object.assign(base, pickParams(src, options.keys));
  }

  for (const [key, value] of Object.entries(overrides)) {
    if (!isPresentParamValue(value)) {
      delete base[key];
      continue;
    }
    base[key] = value;
  }

  return base;
}

const MESSAGES_TAB_PARAM_KEYS = ['chatId', 'compose', 'panel'] as const;

export { mergeParams, MESSAGES_TAB_PARAM_KEYS };
export type { LooseSearchParams, MergeParamsOptions };
