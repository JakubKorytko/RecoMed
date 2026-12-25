const DEFAULT_TIMEOUT_MS = 30_000;
// A model answers slower than the database, and a file takes as long as the link needs.
const SLOW_TIMEOUT_MS = 180_000;
const SLOW_ENDPOINTS = /check_interactions|generate_recommendation|export_case/;

// A server that accepts the connection and never answers would leave the screen waiting for good.
async function fetchWithTimeout(url: string, options: RequestInit) {
  const isSlow = SLOW_ENDPOINTS.test(url) || options.body instanceof FormData;
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(),
    isSlow ? SLOW_TIMEOUT_MS : DEFAULT_TIMEOUT_MS,
  );
  try {
    return await fetch(url, { ...options, signal: controller.signal });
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
