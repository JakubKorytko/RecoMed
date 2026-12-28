// ============ Drugs API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import { SLOW_REQUEST } from '@api/helpers/fetchWithTimeout';
import type { DrugInfo, DrugSearchResponse, DrugSearchResult } from './models';
import type { CheckInteractionsRequest } from './models/request.types';
import type { API } from '@api/types/internal.types';
import type CheckInteractionsResponse from './models/CheckInteractionsResponse.model';

const routes = bindRoutes({
  searchDrugs: '/drugs/search/?q=:query',
  searchDailyMed: '/drugs/search/?q=:query',
  getDrugsByCategory: '/drugs/by_category/?category=:category',
  checkInteractions: '/drugs/check_interactions/',
});

const transforms = {
  getSearchDrugs: (data: DrugSearchResponse | null): DrugSearchResult[] => {
    if (!data) return [];
    return data.results.map((result) => {
      const displayName = result.name || result.externalId;
      return {
        id: result.id,
        name: displayName,
        genericName: result.genericName || '',
        manufacturer: result.manufacturer || '',
        strength: result.strength,
        dosageForm: '',
        category: undefined,
        indications: [],
        contraindications: [],
        sideEffects: [],
        interactions: [],
        averageRating: 0,
        reviewCount: 0,
        externalId: result.externalId,
        source: result.source,
        detailUrl: result.detailUrl,
        leafletUrl: result.leafletUrl,
        nameType: result.nameType,
        setId: result.setId,
        title: result.title,
        publishedDate: result.publishedDate,
        labelSummary: result.labelSummary,
      };
    });
  },
};

const drugsApi = Auth({
  $searchDrugs: routes.searchDrugs.get<DrugSearchResponse, DrugSearchResult[]>({
    transform: transforms.getSearchDrugs,
  }),

  $getDrugsByCategory: routes.getDrugsByCategory.get<DrugInfo[]>(),

  $checkInteractions: routes.checkInteractions.post<
    CheckInteractionsRequest,
    CheckInteractionsResponse
  >(SLOW_REQUEST),
}) satisfies API;

export default drugsApi;
export type * as DrugsTypes from './models';
