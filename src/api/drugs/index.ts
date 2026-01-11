// ============ Drugs API ============
import { simulateAPIOperation } from '@api/helpers';
import drugs from '@api/db/drugs';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const drugsApi = {
  $searchDrugs: async (query: string): Promise<APITypes.Drugs.DrugInfo[]> => {
    await simulateAPIOperation(400);
    const lowerQuery = query.toLowerCase();
    return drugs.filter(
      (d) =>
        d.name.toLowerCase().includes(lowerQuery) ||
        d.genericName.toLowerCase().includes(lowerQuery),
    );
  },

  $getDrugById: async (
    drugId: string,
  ): Promise<APITypes.Drugs.DrugInfo | null> => {
    await simulateAPIOperation(300);
    return drugs.find((d) => d.id === drugId) || null;
  },

  $getAllDrugs: async (): Promise<APITypes.Drugs.DrugInfo[]> => {
    await simulateAPIOperation(400);
    return drugs;
  },

  $getDrugsByCategory: async (
    category: APITypes.Drugs.DrugCategory,
  ): Promise<APITypes.Drugs.DrugInfo[]> => {
    await simulateAPIOperation(400);
    return drugs.filter((d) => d.category === category);
  },

  $checkInteractions: async (
    drugIds: string[],
  ): Promise<{
    hasInteractions: boolean;
    interactions: APITypes.Drugs.InteractionResult[];
  }> => {
    await simulateAPIOperation(500);
    const interactions: APITypes.Drugs.InteractionResult[] = [];

    // Check each pair of drugs for interactions
    for (let i = 0; i < drugIds.length; i++) {
      for (let j = i + 1; j < drugIds.length; j++) {
        const drug1 = drugs.find((d) => d.id === drugIds[i]);
        const drug2 = drugs.find((d) => d.id === drugIds[j]);

        if (drug1 && drug2) {
          // Check if drug1 has interaction with drug2
          const drug1Interaction = drug1.interactions.find(
            (int) => int.drugId === drug2.id,
          );
          if (drug1Interaction) {
            interactions.push({
              drug1,
              drug2,
              severity: drug1Interaction.severity,
              description: drug1Interaction.description,
              recommendation: 'Do not use concomitantly.',
            });
          }

          // Check if drug2 has interaction with drug1
          const drug2Interaction = drug2.interactions.find(
            (int) => int.drugId === drug1.id,
          );
          if (drug2Interaction && !drug1Interaction) {
            interactions.push({
              drug1: drug2,
              drug2: drug1,
              severity: drug2Interaction.severity,
              description: drug2Interaction.description,
              recommendation: 'Do not use concomitantly.',
            });
          }
        }
      }
    }

    return {
      hasInteractions: interactions.length > 0,
      interactions,
    };
  },
} as const satisfies API;

export default drugsApi;
export type * as DrugsTypes from './models';
