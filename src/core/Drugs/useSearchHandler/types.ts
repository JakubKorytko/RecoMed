import type { APITypes } from '@api';

type SearchModel = {
  query: string;
  results: APITypes.Drugs.DrugInfo[];
  searching: boolean;
  category: APITypes.Drugs.DrugCategory | null;
};

type FilterResultsCallback = (
  results: APITypes.Drugs.DrugSearchResult[] | null,
) => APITypes.Drugs.DrugSearchResult[] | undefined;

export type { SearchModel, FilterResultsCallback };
