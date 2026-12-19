import { useEffect, useRef, useState } from 'react';
import { callAPI } from '@api';
import { shouldShowDrugCategories } from '@src/utils/featureFlags';
import type { APITypes } from '@api';
import type {
  FilterResultsCallback,
  SearchModel,
} from '#app/Drugs/useSearchHandler/types';
import type React from 'react';

function useSearchHandler(
  filterSearchResults?: FilterResultsCallback,
): [SearchModel, React.Dispatch<React.SetStateAction<SearchModel>>] {
  const showDrugCategories = shouldShowDrugCategories();

  const [searchModel, setSearchModel] = useState<SearchModel>({
    query: '',
    results: [],
    searching: false,
    category: null,
  });

  // eslint-disable-next-line no-restricted-syntax -- Monotonic request id for stale response guard
  const searchRequestIdRef = useRef(0);
  // eslint-disable-next-line no-restricted-syntax -- Debounce timer handle must survive renders without state churn
  const searchDebounceRef = useRef<NodeJS.Timeout | null>(null);

  if (
    !searchModel.query.trim() &&
    !searchModel.category &&
    (searchModel.searching || searchModel.results.length > 0)
  ) {
    setSearchModel((model) => ({ ...model, searching: false, results: [] }));
  }

  useEffect(() => {
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
      searchDebounceRef.current = null;
    }

    const normalized = searchModel.query.trim();
    if (!normalized) {
      searchRequestIdRef.current += 1;
      return;
    }

    const filterAtScheduleTime = filterSearchResults;

    const handleSearch = async () => {
      if (showDrugCategories) {
        setSearchModel((model) => ({ ...model, category: null }));
      }

      const requestId = ++searchRequestIdRef.current;
      setSearchModel((model) => ({ ...model, searching: true }));

      let raw: APITypes.Drugs.DrugSearchResult[] | null | undefined;
      try {
        const response = await callAPI('drugs$searchDrugs', {
          query: normalized,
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

    searchDebounceRef.current = setTimeout(() => {
      void handleSearch();
    }, 300);

    return () => {
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
        searchDebounceRef.current = null;
      }
    };
  }, [filterSearchResults, searchModel.query, showDrugCategories]);

  return [searchModel, setSearchModel];
}

export default useSearchHandler;
