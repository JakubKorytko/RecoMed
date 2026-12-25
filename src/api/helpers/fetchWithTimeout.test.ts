import fetchWithTimeout, { SLOW_REQUEST } from './fetchWithTimeout';

describe('fetchWithTimeout', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    globalThis.fetch = jest.fn(
      (_url, options?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          options?.signal?.addEventListener('abort', () =>
            reject(new Error('aborted')),
          );
        }),
    );
  });
  afterEach(() => jest.useRealTimers());

  it('gives up on a silent server', async () => {
    const request = fetchWithTimeout('/api/cases/', {});
    const failure = expect(request).rejects.toThrow('Network request failed');
    await jest.advanceTimersByTimeAsync(30_000);
    await failure;
  });

  it('waits longer for a model answer', async () => {
    const settled = jest.fn();
    fetchWithTimeout('/api/drugs/check_interactions/', SLOW_REQUEST).catch(
      settled,
    );
    await jest.advanceTimersByTimeAsync(30_000);
    expect(settled).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(150_000);
    expect(settled).toHaveBeenCalled();
  });
});
