// Simulate network delay
const simulateAPIOperation = (ms: number = 500, ..._: unknown[]) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export { simulateAPIOperation };
