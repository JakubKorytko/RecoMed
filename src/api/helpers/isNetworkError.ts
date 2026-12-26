// Browsers and React Native throw a TypeError; Expo's native fetch throws an Error starting with "fetch failed".
function isNetworkError(error: unknown) {
  if (!(error instanceof Error)) return false;
  if (error.message.startsWith('fetch failed')) return true;
  return (
    error instanceof TypeError &&
    /Network request failed|Failed to fetch/i.test(error.message)
  );
}

export default isNetworkError;
