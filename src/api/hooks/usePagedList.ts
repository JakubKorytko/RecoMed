import { useEffect, useEffectEvent, useRef, useState } from 'react';
import APIStatus from '@api/APIStatus';
import mapStatusForError from '@api/helpers/mapStatusForError';
import useOnChange from '@src/hooks/useOnChange';
import type { APIStatusValue } from '@api/APIStatus';
import type { APIMethods, PaginatedResponse } from '@api/types/internal.types';
import type { APIResult } from '@api/types/apiTypes';

type Page<T> = { status: APIStatusValue; data: PaginatedResponse<T> | null };

type State<T> = {
  items: T[];
  status: APIStatusValue;
  pages: number;
  total: number;
  hasMore: boolean;
};

const appendUnique = <T extends { id: number | string }>(
  items: T[],
  next: T[],
) => {
  const known = new Set(items.map((item) => item.id));
  return [...items, ...next.filter((item) => !known.has(item.id))];
};

type PagedList<T> = {
  items: T[];
  status: APIStatusValue;
  total: number;
  loadMore: () => Promise<void>;
  revalidate: () => Promise<void>;
  refresh: () => Promise<void>;
};

/** Server-paginated list that grows with loadMore; a new key starts it over. */
function usePagedList<T extends { id: number | string }>(
  api: keyof APIMethods,
  key: string,
  fetchPage: (page: string) => Promise<APIResult<keyof APIMethods>>,
): PagedList<T> {
  const [state, setState] = useState<State<T>>({
    items: [],
    status: APIStatus.loading,
    pages: 1,
    total: 0,
    hasMore: false,
  });
  // eslint-disable-next-line no-restricted-syntax -- Request bookkeeping has to change before the next render
  const requests = useRef({
    // A response from an older generation of the list is dropped
    generation: 0,
    isLoadingMore: false,
    isReloading: false,
  });

  const request = async (page: number): Promise<Page<T>> => {
    const result = await fetchPage(String(page));
    return {
      status: mapStatusForError(api, result),
      data: result.value as unknown as PaginatedResponse<T> | null,
    };
  };

  // Reloads the pages already shown, so the reader keeps their place.
  const reload = async (pages: number) => {
    const generation = ++requests.current.generation;
    requests.current.isReloading = true;
    let items: T[] = [];
    let hasMore = false;
    let loaded = 0;
    let total = 0;
    for (let page = 1; page <= pages; page += 1) {
      const { status, data } = await request(page);
      if (generation !== requests.current.generation) return;
      if (status !== APIStatus.success || !data) {
        requests.current.isReloading = false;
        setState((previous) => ({
          ...previous,
          status: previous.items.length > 0 ? APIStatus.success : status,
        }));
        return;
      }
      items = appendUnique(items, data.results);
      hasMore = Boolean(data.next);
      loaded = page;
      total = data.count;
      if (!hasMore) break;
    }
    requests.current.isReloading = false;
    setState({
      items,
      status: APIStatus.success,
      pages: loaded,
      total,
      hasMore,
    });
  };

  useOnChange(
    [key],
    () => {
      setState((previous) => ({
        ...previous,
        items: [],
        status: APIStatus.loading,
        pages: 1,
        hasMore: false,
      }));
    },
    { skipMount: true },
  );

  const loadFirstPage = useEffectEvent(() => reload(1));

  useEffect(() => {
    const load = async () => {
      await loadFirstPage();
    };
    void load();
  }, [key]);

  const loadMore = async () => {
    const { isLoadingMore, isReloading, generation } = requests.current;
    if (isLoadingMore || isReloading || !state.hasMore) return;
    requests.current.isLoadingMore = true;
    const page = state.pages + 1;
    const { status, data } = await request(page);
    requests.current.isLoadingMore = false;
    const isStale = generation !== requests.current.generation;
    if (isStale || status !== APIStatus.success || !data) return;
    setState((previous) => ({
      ...previous,
      items: appendUnique(previous.items, data.results),
      pages: page,
      total: data.count,
      hasMore: Boolean(data.next),
    }));
  };

  return {
    items: state.items,
    status: state.status,
    total: state.total,
    loadMore,
    revalidate: () => reload(state.pages),
    refresh: () => {
      setState((previous) => ({ ...previous, status: APIStatus.loading }));
      return reload(1);
    },
  };
}

export default usePagedList;
