function JSONParse<T = Record<string, unknown>>(value: string) {
  return JSON.parse(value) as T;
}

// eslint-disable-next-line import/prefer-default-export
export { JSONParse };
