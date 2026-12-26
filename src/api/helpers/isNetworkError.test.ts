import isNetworkError from './isNetworkError';

describe('isNetworkError', () => {
  it.each([
    new TypeError('Network request failed'),
    new TypeError('Failed to fetch'),
    new Error('fetch failed: java.net.UnknownHostException: no such host'),
  ])('recognises %s', (error) => {
    expect(isNetworkError(error)).toBe(true);
  });

  it.each([
    new Error('Failed to fetch'),
    new TypeError('x is undefined'),
    'no',
  ])('ignores %s', (error) => {
    expect(isNetworkError(error)).toBe(false);
  });
});
