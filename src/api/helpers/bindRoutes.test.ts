import bindRoutes from './bindRoutes';
import fetchWithTimeout from './fetchWithTimeout';

jest.mock('./fetchWithTimeout', () => jest.fn());

const fetchMock = jest.mocked(fetchWithTimeout);

beforeEach(() => {
  fetchMock.mockResolvedValue(
    new Response(JSON.stringify({ count: 2 }), {
      headers: { 'content-type': 'application/json' },
    }),
  );
});

it('transforms the answer and passes the other options to every request', async () => {
  const { cases } = bindRoutes({ cases: '/cases/' });
  const call = cases.get<{ count: number }, number>({
    timeoutMs: 5000,
    transform: (data) => data?.count ?? 0,
  });

  await expect(call({})).resolves.toBe(2);
  expect(fetchMock.mock.calls[0][1]).toMatchObject({ timeoutMs: 5000 });
  expect(fetchMock.mock.calls[0][1]).not.toHaveProperty('transform');
});
