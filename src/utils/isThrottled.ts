const isThrottled = (payload: unknown) => {
  if (!payload || typeof payload !== 'object') return false;
  const { detail } = payload as { detail?: unknown };
  return typeof detail === 'string' && /throttled/i.test(detail);
};

export default isThrottled;
