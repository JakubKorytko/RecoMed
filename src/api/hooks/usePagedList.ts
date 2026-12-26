import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  // eslint-disable-next-line no-restricted-syntax -- Latest request builder without making it an effect dependency
  const fetchRef = useRef(fetchPage);
  // eslint-disable-next-line no-restricted-syntax -- Drops responses that belong to an older key
  const runRef = useRef(0);
  // eslint-disable-next-line no-restricted-syntax -- One page request at a time, without a render in between
  const busyRef = useRef(false);
  // eslint-disable-next-line no-restricted-syntax -- A reload is replacing the pages, so none can be appended
  const reloadingRef = useRef(false);

  useEffect(() => {
    fetchRef.current = fetchPage;
  });

  const request = async (page: number): Promise<Page<T>> => {
    const result = await fetchRef.current(String(page));
    return {
      status: mapStatusForError(api, result),
      data: result.value as unknown as PaginatedResponse<T> | null,
    };
  };

  // Reloads the pages already shown, so the reader keeps their place.
  const reload = async (pages: number) => {
    const run = ++runRef.current;
    reloadingRef.current = true;
    let items: T[] = [];
    let hasMore = false;
    let loaded = 0;
    let total = 0;
    for (let page = 1; page <= pages; page += 1) {
      const { status, data } = await request(page);
      if (run !== runRef.current) return;
      if (status !== APIStatus.success || !data) {
        reloadingRef.current = false;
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
    reloadingRef.current = false;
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

  // eslint-disable-next-line no-restricted-syntax -- Latest reload, so the effect runs only for a new key
  const reloadRef = useRef(reload);
  useLayoutEffect(() => {
    reloadRef.current = reload;
  });

  useEffect(() => {
    void reloadRef.current(1);
  }, [key]);

  const loadMore = async () => {
    if (busyRef.current || reloadingRef.current || !state.hasMore) return;
    busyRef.current = true;
    const run = runRef.current;
    const page = state.pages + 1;
    const { status, data } = await request(page);
    busyRef.current = false;
    if (run !== runRef.current || status !== APIStatus.success || !data) return;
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
