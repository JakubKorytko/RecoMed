import { useEffect, useRef, useState } from 'react';
import { callAPI } from '@api';
import useDebounced from '@src/hooks/useDebounced';
import type { APITypes } from '@api';
import type {
  FilterResultsCallback,
  SearchModel,
} from '#app/Drugs/useSearchHandler/types';
import type React from 'react';

function useSearchHandler(
  filterSearchResults?: FilterResultsCallback,
): [SearchModel, React.Dispatch<React.SetStateAction<SearchModel>>] {
  const [searchModel, setSearchModel] = useState<SearchModel>({
    query: '',
    results: [],
    searching: false,
    category: null,
  });

  const typed = searchModel.query.trim();
  const query = useDebounced(typed);
  // eslint-disable-next-line no-restricted-syntax -- Monotonic request id for stale response guard
  const searchRequestIdRef = useRef(0);
  if (
    !searchModel.query.trim() &&
    !searchModel.category &&
    (searchModel.searching || searchModel.results.length > 0)
  ) {
    setSearchModel((model) => ({ ...model, searching: false, results: [] }));
  }

  // Clearing the box drops the pending answer at once, ahead of the debounced value
  useEffect(() => {
    if (!typed) searchRequestIdRef.current += 1;
  }, [typed]);

  useEffect(() => {
    if (!query) return;

    const filterAtScheduleTime = filterSearchResults;

    const handleSearch = async () => {
      setSearchModel((model) => ({ ...model, category: null }));

      const requestId = ++searchRequestIdRef.current;
      setSearchModel((model) => ({ ...model, searching: true }));

      let raw: APITypes.Drugs.DrugSearchResult[] | null | undefined;
      try {
        const response = await callAPI('drugs$searchDrugs', {
          query,
        });
        raw = response.value;
      } catch (error) {
        console.error('Error searching drugs:', error);
      }

      if (requestId !== searchRequestIdRef.current) {
        setSearchModel((model) => ({ ...model, searching: false }));
        return;
      }

      let filtered = raw;
      if (filterAtScheduleTime) {
        filtered = filterAtScheduleTime(raw ?? null);
      }

      const nextRows = filtered ?? [];
      setSearchModel((model) => ({
        ...model,
        results: nextRows,
        searching: false,
      }));
    };

    void handleSearch();
  }, [filterSearchResults, query]);

  return [searchModel, setSearchModel];
}

export default useSearchHandler;
