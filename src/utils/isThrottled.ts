const isThrottled = (payload: unknown) => {
  if (!payload || typeof payload !== 'object') return false;
  const { detail, code } = payload as { detail?: unknown; code?: unknown };
  if (code === 'ip_banned') return true;
  return typeof detail === 'string' && /throttled/i.test(detail);
};

export default isThrottled;
