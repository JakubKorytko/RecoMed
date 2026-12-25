import withIdempotencyKey from './idempotency';

jest.mock('@src/Storage', () => ({
  __esModule: true,
  default: {
    keys: { pendingCreates: 'pending_creates' },
    getItem: jest.fn(() => Promise.resolve(null)),
    setItem: jest.fn(() => Promise.resolve()),
  },
}));

const post = (body: string) => ({ method: 'POST', body });
const keyOf = (options: RequestInit) =>
  new Headers(options.headers).get('Idempotency-Key');

const lost = () => new TypeError('Network request failed');
const refused = () => Object.assign(new Error('Bad request'), { status: 400 });

const run = async (body: string, failure?: Error, url = '/cases/') => {
  let sent: string | null = null;
  await withIdempotencyKey(url, post(body), (options) => {
    sent = keyOf(options);
    return failure ? Promise.reject(failure) : Promise.resolve();
  }).catch(() => undefined);
  return sent;
};

describe('withIdempotencyKey', () => {
  it('repeats the key after a lost connection', async () => {
    const first = await run('a', lost());
    expect(await run('a')).toBe(first);
    expect(await run('a')).not.toBe(first);
  });

  it('takes a new key after a refusal', async () => {
    const first = await run('b', refused());
    expect(await run('b')).not.toBe(first);
  });

  it('gives identical requests sent together different keys', async () => {
    const keys = await Promise.all([run('c'), run('c')]);
    expect(keys[0]).not.toBe(keys[1]);
  });

  it('adds no key to other requests', async () => {
    expect(await run('d', undefined, '/auth/login/')).toBeNull();
  });
});
