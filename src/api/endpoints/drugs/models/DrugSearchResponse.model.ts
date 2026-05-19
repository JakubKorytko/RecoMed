import type DrugSearchResult from './DrugSearchResult.model';

interface DrugSearchResponse {
  provider: string;
  source: string;
  query: string;
  results: DrugSearchResult[];
}

export default DrugSearchResponse;
