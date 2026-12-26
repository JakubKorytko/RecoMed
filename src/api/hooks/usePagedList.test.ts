import { act, renderHook } from '@testing-library/react-native';
import APIStatus from '@api/APIStatus';
import usePagedList from './usePagedList';
import type { APIStatusValue } from '@api/APIStatus';

jest.mock('@api/helpers/mapStatusForError', () => ({
  __esModule: true,
  default: (_: string, result: { status: string }) => result.status,
}));

const fetchPage = jest.fn<Promise<Answer>, [string]>();

type FetchPage = Parameters<typeof usePagedList<{ id: number }>>[2];
type Answer = Awaited<ReturnType<FetchPage>>;

const answer = (status: APIStatusValue, value: unknown) =>
  ({ status, value }) as Answer;

const page = (from: number, next: boolean) =>
  answer(APIStatus.success, {
    count: 60,
    next: next ? 'next' : null,
    results: Array.from({ length: 20 }, (_, index) => ({ id: from + index })),
  });

const failure = answer(APIStatus.failed, null);

const renderList = () =>
  renderHook(
    ({ listKey }: { listKey: string }) =>
      usePagedList<{ id: number }>('cases$getCasesPage', listKey, fetchPage),
    { initialProps: { listKey: 'all' } },
  );

const serve = (number: string) =>
  Promise.resolve(page((Number(number) - 1) * 20, Number(number) < 3));

beforeEach(() => {
  fetchPage.mockReset();
  fetchPage.mockImplementation(serve);
});

it('keeps the rows and leaves the loading state when a refresh fails', async () => {
  const { result } = await renderList();
  fetchPage.mockImplementation(() => Promise.resolve(failure));

  await act(async () => {
    await result.current.refresh();
  });

  expect(result.current.items).toHaveLength(20);
  expect(result.current.status).toBe(APIStatus.success);
});

it('does not append a page while a refresh replaces the list', async () => {
  const { result } = await renderList();
  await act(async () => {
    await result.current.loadMore();
  });

  let answer: (value: Answer) => void = () => {};
  fetchPage.mockImplementation(
    () =>
      new Promise((resolve) => {
        answer = resolve;
      }),
  );
  let refreshing: Promise<void> = Promise.resolve();
  await act(() => {
    refreshing = result.current.refresh();
    return Promise.resolve();
  });
  await act(() => result.current.loadMore());

  expect(fetchPage.mock.calls.map(([number]) => number)).toEqual([
    '1',
    '2',
    '1',
  ]);

  await act(async () => {
    answer(page(0, true));
    await refreshing;
  });
  fetchPage.mockImplementation(serve);
  await act(async () => {
    await result.current.loadMore();
  });

  // The page after the refreshed one is the second, so no row is skipped.
  expect(result.current.items.map(({ id }) => id)).toEqual(
    Array.from({ length: 40 }, (_, index) => index),
  );
});

it('ignores a late page that belongs to the previous key', async () => {
  const { result, rerender } = await renderList();
  let answer: (value: Answer) => void = () => {};
  fetchPage.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        answer = resolve;
      }),
  );
  let loading: Promise<void> = Promise.resolve();
  await act(() => {
    loading = result.current.loadMore();
    return Promise.resolve();
  });

  await rerender({ listKey: 'mine' });
  await act(async () => {
    answer(page(20, true));
    await loading;
  });

  expect(result.current.items).toHaveLength(20);
});
