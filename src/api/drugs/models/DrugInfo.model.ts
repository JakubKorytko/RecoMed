import type { DrugCategory } from './types';
import type DrugInteraction from './DrugInteraction.model';

interface DrugInfo {
  id: number;
  name: string;
  genericName: string;
  manufacturer: string;
  dosageForm: string;
  category?: DrugCategory;
  indications: string[];
  contraindications: string[];
  sideEffects: string[];
  interactions: DrugInteraction[];
  averageRating: number;
  reviewCount: number;
}

export default DrugInfo;
