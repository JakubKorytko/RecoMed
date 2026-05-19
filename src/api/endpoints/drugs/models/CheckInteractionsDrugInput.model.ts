interface CheckInteractionsDrugInput {
  provider?: string;
  externalId?: string;
  setId?: string;
  name?: string;
  title?: string;
  detailUrl?: string;
  leafletUrl?: string;
  genericName?: string;
  manufacturer?: string;
  dosageForm?: string;
  publishedDate?: string;
  nameType?: string;
  indications?: string[];
  contraindications?: string[];
  sideEffects?: string[];
  interactions?: unknown[];
  labelSections?: Record<string, unknown>;
  labelSummary?: Record<string, unknown>;
  id?: number;
  source?: string;
}

export default CheckInteractionsDrugInput;
