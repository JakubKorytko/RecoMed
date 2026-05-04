// ============ Drugs API ============
import bindRoutes from '@api/bindRoutes';
import type { CheckInteractionsRequest } from './models/request.types';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';
import type CheckInteractionsResponse from './models/CheckInteractionsResponse.model';

// All drug routes are public
const routes = bindRoutes({
  getAllDrugs: '/drugs/',
  searchDrugs: '/drugs/search/?q=:query',
  searchDailyMed: '/drugs/search/?q=:query',
  getDrugById: '/drugs/:drugId/',
  getDrugsByCategory: '/drugs/by_category/?category=:category',
  checkInteractions: '/drugs/check_interactions/',
  getDailyMedDrugByName: '/drugs/dailymed/:externalId/',
});

const transforms = {
  getAllDrugs: (data: PaginatedResponse<APITypes.Drugs.DrugInfo> | null) => {
    if (!data) return [];
    return data.results;
  },
  getSearchDrugs: (
    data: APITypes.Drugs.DrugSearchResponse | null,
  ): APITypes.Drugs.DrugSearchResult[] => {
    if (!data) return [];
    return data.results.map((result) => {
      const displayName = result.name || result.externalId;
      return {
        id: result.id,
        name: displayName,
        genericName: result.genericName || '',
        manufacturer: '',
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

// All endpoints are public (no auth required)
const drugsApi = {
  $getAllDrugs: routes.getAllDrugs.get<
    PaginatedResponse<APITypes.Drugs.DrugInfo>,
    APITypes.Drugs.DrugInfo[]
  >(transforms.getAllDrugs),

  $searchDrugs: routes.searchDrugs.get<
    APITypes.Drugs.DrugSearchResponse,
    APITypes.Drugs.DrugSearchResult[]
  >(transforms.getSearchDrugs),

  $getDrugById: routes.getDrugById.get<APITypes.Drugs.DrugInfo>(),

  $getDrugsByCategory:
    routes.getDrugsByCategory.get<APITypes.Drugs.DrugInfo[]>(),

  $checkInteractions: routes.checkInteractions.post<
    CheckInteractionsRequest,
    CheckInteractionsResponse
  >(),

  $getDailyMedDrugByName: routes.getDailyMedDrugByName.get<
    APITypes.Drugs.ExternalDrugReference & {
      id: number;
      genericName?: string;
      manufacturer?: string;
      dosageForm?: string;
      category?: APITypes.Drugs.DrugCategory;
      indications?: string[];
      contraindications?: string[];
      sideEffects?: string[];
      interactions?: APITypes.Drugs.DrugInteraction[];
      averageRating?: number;
      reviewCount?: number;
      nameType?: string;
      detailUrl?: string | null;
      leafletUrl?: string | null;
      setId?: string;
      title?: string;
      publishedDate?: string;
      labelSummary?: Record<string, unknown>;
    }
  >(),
} satisfies API;

export default drugsApi;
export type * as DrugsTypes from './models';
