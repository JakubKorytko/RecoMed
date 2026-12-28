import type { DrugCategory } from './types';
import type DrugInteraction from './DrugInteraction.model';

interface DrugInfo {
  id: number;
  name: string;
  genericName: string;
  manufacturer: string;
  dosageForm: string;
  strength?: string;
  category?: DrugCategory;
  indications: string[];
  contraindications: string[];
  sideEffects: string[];
  interactions: DrugInteraction[];
  averageRating: number;
  reviewCount: number;
  externalId?: string;
  source?: string;
  detailUrl?: string | null;
  leafletUrl?: string | null;
  nameType?: string;
  setId?: string;
  title?: string;
  publishedDate?: string;
  labelSummary?: {
    source?: string;
    labelCount?: number;
    brandName?: string | null;
    genericName?: string | null;
    indicationsAndUsage?: string;
    contraindications?: string;
    drugInteractions?: string;
    warnings?: string;
    boxedWarning?: string;
  };
}

export default DrugInfo;
