const isInFuture = (date?: string | null) =>
  Boolean(date) && new Date(date!).getTime() > Date.now();

export default isInFuture;
