const toMessage = (payload: unknown) => {
  if (typeof payload === 'string' && payload.trim()) {
    return payload;
  }
  if (Array.isArray(payload) && payload.length > 0) {
    return payload.map((entry) => String(entry)).join(', ');
  }
  return null;
};

export { toMessage };
