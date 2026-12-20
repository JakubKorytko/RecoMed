import refs from '@src/refs';
import type { APITypes } from '@api';

const filterDrugs = (drugs: APITypes.Drugs.DrugInfo[]) => {
  return drugs.filter((drug, index, list) => {
    const key = [
      drug.externalId?.trim() || '',
      String(drug.id),
      drug.name.trim() || '',
    ]
      .filter(Boolean)
      .join(':');

    return (
      index ===
      list.findIndex((candidate) => {
        const candidateKey = [
          candidate.externalId?.trim() || '',
          String(candidate.id),
          candidate.name.trim() || '',
        ]
          .filter(Boolean)
          .join(':');
        return candidateKey === key;
      })
    );
  });
};

const CATEGORY_KEYS = [
  {
    key: refs.drug.category.cardiovascular,
    icon: 'heart-outline',
    colorKey: 'cardiology',
  },
  {
    key: refs.drug.category.antibiotics,
    icon: 'medical-outline',
    colorKey: 'success',
  },
  {
    key: refs.drug.category.painRelief,
    icon: 'bandage-outline',
    colorKey: 'warning',
  },
  { key: refs.drug.category.diabetes, icon: 'water-outline', colorKey: 'info' },
  {
    key: refs.drug.category.mentalHealth,
    icon: 'sad-outline',
    colorKey: 'neurology',
  },
  {
    key: refs.drug.category.gastrointestinal,
    icon: 'nutrition-outline',
    colorKey: 'internal',
  },
] as const;

const CATEGORY_COLORS = ['success', 'warning', 'info'] as const;

export { filterDrugs, CATEGORY_KEYS, CATEGORY_COLORS };
