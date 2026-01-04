type DrugCategory =
  | "cardiovascular"
  | "antibiotics"
  | "pain_relief"
  | "diabetes"
  | "mental_health"
  | "respiratory"
  | "gastrointestinal";

interface DrugInfo {
  id: string;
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

interface DrugInteraction {
  drugId: string;
  drugName: string;
  severity: "mild" | "moderate" | "severe";
  description: string;
}

export type { DrugInteraction, DrugInfo, DrugCategory };
