// ============ Drugs API ============
import { simulateAPIOperation } from '@api/helpers';
import mockDrugs from './data';
import type { API } from '@api/types';
import type { DrugInfo } from '@src/types/drug';

const drugsApi = {
  $searchDrugs: async (query: string): Promise<DrugInfo[]> => {
    await simulateAPIOperation(400);
    const lowerQuery = query.toLowerCase();
    return mockDrugs.filter(
      (d) =>
        d.name.toLowerCase().includes(lowerQuery) ||
        d.genericName.toLowerCase().includes(lowerQuery),
    );
  },

  $getDrugById: async (drugId: string): Promise<DrugInfo | null> => {
    await simulateAPIOperation(300);
    return mockDrugs.find((d) => d.id === drugId) || null;
  },

  $getAllDrugs: async (): Promise<DrugInfo[]> => {
    await simulateAPIOperation(400);
    return mockDrugs;
  },

  $getDrugsByCategory: async (category: string): Promise<DrugInfo[]> => {
    await simulateAPIOperation(400);
    // Map display category names to internal category values
    const categoryMap: Record<string, string> = {
      cardiovascular: 'cardiovascular',
      antibiotics: 'antibiotics',
      'pain relief': 'pain_relief',
      diabetes: 'diabetes',
      'mental health': 'mental_health',
      respiratory: 'respiratory',
      gastrointestinal: 'gastrointestinal',
    };
    const normalizedCategory =
      categoryMap[category.toLowerCase()] ||
      category.toLowerCase().replace(' ', '_');
    return mockDrugs.filter((d) => d.category === normalizedCategory);
  },

  $checkInteractions: async (
    drugIds: string[],
  ): Promise<{
    hasInteractions: boolean;
    interactions: {
      drug1: DrugInfo;
      drug2: DrugInfo;
      severity: 'mild' | 'moderate' | 'severe';
      description: string;
    }[];
  }> => {
    await simulateAPIOperation(500);
    const interactions: {
      drug1: DrugInfo;
      drug2: DrugInfo;
      severity: 'mild' | 'moderate' | 'severe';
      description: string;
    }[] = [];

    // Check each pair of drugs for interactions
    for (let i = 0; i < drugIds.length; i++) {
      for (let j = i + 1; j < drugIds.length; j++) {
        const drug1 = mockDrugs.find((d) => d.id === drugIds[i]);
        const drug2 = mockDrugs.find((d) => d.id === drugIds[j]);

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
