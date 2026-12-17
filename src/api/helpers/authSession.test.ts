import AuthSession from './authSession';

const mockStore = new Map<string, string>();

jest.mock('@src/Storage', () => ({
  __esModule: true,
  default: {
    keys: { authToken: 'authToken', demoSandbox: 'demoSandbox' },
    getItem: (key: string) => Promise.resolve(mockStore.get(key) ?? null),
    setItem: (key: string, value: string) => {
      mockStore.set(key, value);
      return Promise.resolve();
    },
    removeItem: (key: string) => {
      mockStore.delete(key);
      return Promise.resolve();
    },
  },
}));

afterEach(() => {
  delete process.env.EXPO_PUBLIC_DEMO;
  mockStore.clear();
});

it.each([
  ['true', 'key', 's1.key'],
  ['true', 's2.key', 's2.key'],
  ['false', 'key', 'key'],
])('demo=%s stores %s as %s', async (demo, token, stored) => {
  process.env.EXPO_PUBLIC_DEMO = demo;
  mockStore.set('demoSandbox', 's1');

  await AuthSession.persistAuthToken(token);

  await expect(AuthSession.getAuthToken()).resolves.toBe(stored);
});

it('clears the token', async () => {
  await AuthSession.persistAuthToken('key');
  await AuthSession.clearAuthToken();

  await expect(AuthSession.getAuthToken()).resolves.toBeNull();
});
