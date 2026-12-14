import {
  demoErrorMessage,
  enterDemo,
  getRecoveryQuestion,
  registerDemo,
} from './session';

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
  },
}));

const respond = (body: object, ok = true) =>
  ({ ok, json: () => Promise.resolve(body) }) as Response;

const fetchMock = jest.fn<Promise<Response>, [string, RequestInit]>();

beforeEach(() => {
  mockStore.clear();
  fetchMock.mockReset();
  global.fetch = fetchMock as unknown as typeof fetch;
});

it('stores the sandbox and token of the entered account', async () => {
  fetchMock.mockResolvedValue(respond({ sandbox: 's1', token: 's1.key' }));

  await enterDemo('admin');

  expect(mockStore.get('demoSandbox')).toBe('s1');
  expect(mockStore.get('authToken')).toBe('s1.key');
});

it('asks for the sandbox the device already has', async () => {
  mockStore.set('demoSandbox', 's1');
  fetchMock.mockResolvedValue(respond({ sandbox: 's1', token: 's1.key' }));

  await enterDemo('doctor');

  const [url, init] = fetchMock.mock.calls[0];
  expect(url).toMatch(/\/demo\/enter\/$/);
  expect(init.headers).toMatchObject({ 'X-Demo-Sandbox': 's1' });
});

it('registers inside a sandbox without signing anyone in', async () => {
  fetchMock
    .mockResolvedValueOnce(respond({ sandbox: 's1', token: 's1.key' }))
    .mockResolvedValueOnce(respond({ recoveryCode: 'code' }));

  const result = await registerDemo({
    username: 'ann',
    email: 'ann@example.test',
    password: 'pw',
  });

  expect(result.recoveryCode).toBe('code');
  expect(mockStore.has('authToken')).toBe(false);
});

it('surfaces the first message of a failed request', async () => {
  fetchMock
    .mockResolvedValueOnce(respond({ sandbox: 's1', token: 's1.key' }))
    .mockResolvedValueOnce(respond({ username: ['Unknown user.'] }, false));

  const failure: unknown = await getRecoveryQuestion('ann').catch(
    (error: unknown) => error,
  );

  expect(demoErrorMessage(failure, String)).toBe('Unknown user.');
  expect(demoErrorMessage(new Error('offline'), String)).toBeNull();
});

it('translates a known error code', async () => {
  fetchMock.mockResolvedValue(
    respond({ detail: 'The demo is full.', code: 'demo_full' }, false),
  );

  const failure: unknown = await enterDemo('doctor').catch(
    (error: unknown) => error,
  );

  expect(demoErrorMessage(failure, (key) => key)).toBe('demo.full');
});
