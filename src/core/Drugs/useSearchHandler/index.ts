import { useEffect, useRef, useState } from 'react';
import { callAPI } from '@api';
import { shouldShowDrugCategories } from '@src/utils/featureFlags';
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

  const searchRequestIdRef = useRef(0);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearch = async (
    query: string,
    options?: {
      filterResults?: FilterResultsCallback;
    },
  ) => {
    if (showDrugCategories) {
      setSearchModel((model) => ({ ...model, category: null }));
    }

    const normalized = query.trim();
    if (normalized.length < 1) {
      setSearchModel((model) => ({ ...model, results: [] }));
      return;
    }

    const requestId = ++searchRequestIdRef.current;
    setSearchModel((model) => ({ ...model, searching: true }));
    try {
      const { value: results } = await callAPI('drugs$searchDrugs', {
        query: normalized,
      });
      if (requestId !== searchRequestIdRef.current) {
        return;
      }
      const filtered = options?.filterResults?.(results) ?? results;
      setSearchModel((model) => ({ ...model, results: filtered ?? [] }));
    } catch (error) {
      console.error('Error searching drugs:', error);
    } finally {
      if (requestId === searchRequestIdRef.current) {
        setSearchModel((model) => ({ ...model, searching: false }));
      }
    }
  };

  useEffect(() => {
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
      searchDebounceRef.current = null;
    }

    const normalized = searchModel.query.trim();
    if (!normalized) {
      searchRequestIdRef.current += 1;
      setSearchModel((model) => ({
        ...model,
        searching: false,
        results: [],
      }));
      return;
    }

    searchDebounceRef.current = setTimeout(() => {
      void handleSearch(normalized, { filterResults: filterSearchResults });
    }, 300);

    return () => {
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
        searchDebounceRef.current = null;
      }
    };
  }, [searchModel.query]);

  return [searchModel, setSearchModel];
}

export default useSearchHandler;
