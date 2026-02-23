// ============ Drugs API ============
import bindRoutes from '@api/bindRoutes';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';
import type {
  CheckInteractionsRequest,
  CheckInteractionsResponse,
} from '@api/request.types';

// All drug routes are public
const routes = bindRoutes({
  getAllDrugs: '/drugs/',
  searchDrugs: '/drugs/search/?q=:query',
  getDrugById: '/drugs/:drugId/',
  getDrugsByCategory: '/drugs/by_category/?category=:category',
  checkInteractions: '/drugs/check_interactions/',
});

const transforms = {
  getAllDrugs: (data: PaginatedResponse<APITypes.Drugs.DrugInfo> | null) => {
    if (!data) return [];
    return data.results;
  },
};

// All endpoints are public (no auth required)
const drugsApi = {
  $getAllDrugs: routes.getAllDrugs.get<
    PaginatedResponse<APITypes.Drugs.DrugInfo>,
    APITypes.Drugs.DrugInfo[]
  >(transforms.getAllDrugs),

  $searchDrugs: routes.searchDrugs.get<APITypes.Drugs.DrugInfo[]>(),

  $getDrugById: routes.getDrugById.get<APITypes.Drugs.DrugInfo>(),

  $getDrugsByCategory:
    routes.getDrugsByCategory.get<APITypes.Drugs.DrugInfo[]>(),

  $checkInteractions: routes.checkInteractions.post<
    CheckInteractionsRequest,
    CheckInteractionsResponse
  >(),
} satisfies API;

export default drugsApi;
export type * as DrugsTypes from './models';
