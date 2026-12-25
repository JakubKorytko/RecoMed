import type { RequestOptions } from '@api/types/bindRoutes.types';

const DEFAULT_TIMEOUT_MS = 30_000;
// A model answers slower than the database, and a file takes as long as the link needs.
const SLOW_TIMEOUT_MS = 180_000;
const SLOW_REQUEST: RequestOptions = { timeoutMs: SLOW_TIMEOUT_MS };

// A server that accepts the connection and never answers would leave the screen waiting for good.
async function fetchWithTimeout(url: string, options: RequestOptions) {
  const { timeoutMs, ...init } = options;
  const fallback =
    init.body instanceof FormData ? SLOW_TIMEOUT_MS : DEFAULT_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs ?? fallback);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (error) {
    // Reported like a lost connection, which the screens already explain.
    if (controller.signal.aborted)
      throw new TypeError('Network request failed');
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

export default fetchWithTimeout;
export { SLOW_REQUEST };
