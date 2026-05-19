import type DrugInfo from './DrugInfo.model';

interface DrugSearchResult extends DrugInfo {
  externalId: string;
  source: string;
  detailUrl?: string | null;
  leafletUrl?: string | null;
  nameType?: string;
}

export default DrugSearchResult;
