// ============ Drugs API ============
import bindRoutes from '@api/helpers/bindRoutes';
import type {
  DrugCategory,
  DrugInfo,
  DrugInteraction,
  DrugSearchResponse,
  DrugSearchResult,
  ExternalDrugReference,
} from './models';
import type { CheckInteractionsRequest } from './models/request.types';
import type { API, PaginatedResponse } from '@api/types/internal.types';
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
  getAllDrugs: (data: PaginatedResponse<DrugInfo> | null) => {
    if (!data) return [];
    return data.results;
  },
  getSearchDrugs: (data: DrugSearchResponse | null): DrugSearchResult[] => {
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
  $getAllDrugs: routes.getAllDrugs.get<PaginatedResponse<DrugInfo>, DrugInfo[]>(
    transforms.getAllDrugs,
  ),

  $searchDrugs: routes.searchDrugs.get<DrugSearchResponse, DrugSearchResult[]>(
    transforms.getSearchDrugs,
  ),

  $getDrugById: routes.getDrugById.get<DrugInfo>(),

  $getDrugsByCategory: routes.getDrugsByCategory.get<DrugInfo[]>(),

  $checkInteractions: routes.checkInteractions.post<
    CheckInteractionsRequest,
    CheckInteractionsResponse
  >(),

  $getDailyMedDrugByName: routes.getDailyMedDrugByName.get<
    ExternalDrugReference & {
      id: number;
      genericName?: string;
      manufacturer?: string;
      dosageForm?: string;
      category?: DrugCategory;
      indications?: string[];
      contraindications?: string[];
      sideEffects?: string[];
      interactions?: DrugInteraction[];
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
