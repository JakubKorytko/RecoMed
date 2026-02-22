// ============ Drugs API ============
import APIEndpoint from '@api/APIEndpoint.internal';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const drugsApi = {
  $searchDrugs: APIEndpoint('/drugs/search/?q=:query').get<
    APITypes.Drugs.DrugInfo[]
  >(),

  $getDrugById: APIEndpoint('/drugs/:drugId').get<APITypes.Drugs.DrugInfo>(),

  $getAllDrugs: APIEndpoint('/drugs/').get<APITypes.Drugs.DrugInfo[]>(),

  $getDrugsByCategory: APIEndpoint(
    '/drugs/by_category/?category=:category',
  ).get<APITypes.Drugs.DrugInfo[]>(),

  $checkInteractions: APIEndpoint('/drugs/check_interactions/').post<
    { drugIds: string[] },
    {
      hasInteractions: boolean;
      interactions: APITypes.Drugs.InteractionResult[];
    }
  >(),
} as const satisfies API;

export default drugsApi;
export type * as DrugsTypes from './models';
