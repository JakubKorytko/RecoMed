import type { APITypes } from '@api';

interface InteractionResult {
  drug1: APITypes.Drugs.DrugInfo | APITypes.Drugs.ExternalDrugReference;
  drug2: APITypes.Drugs.DrugInfo | APITypes.Drugs.ExternalDrugReference;
  severity: APITypes.Drugs.DrugSeverity;
  description: string;
  recommendation: string;
  source?: string;
}
export default InteractionResult;
