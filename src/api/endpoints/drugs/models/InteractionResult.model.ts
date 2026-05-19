import type { DrugsTypes } from '@api/endpoints/drugs';

interface InteractionResult {
  drug1: DrugsTypes.DrugInfo | DrugsTypes.ExternalDrugReference;
  drug2: DrugsTypes.DrugInfo | DrugsTypes.ExternalDrugReference;
  severity: DrugsTypes.DrugSeverity;
  description: string;
  recommendation: string;
  source?: string;
}
export default InteractionResult;
