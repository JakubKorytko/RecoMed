import type { APITypes } from '@api';

interface NonInteractionWarning {
  drug: APITypes.Drugs.DrugInfo | APITypes.Drugs.ExternalDrugReference;
  severity: APITypes.Drugs.DrugSeverity;
  title: string;
  description: string;
  recommendation: string;
  source?: string;
}

export default NonInteractionWarning;
