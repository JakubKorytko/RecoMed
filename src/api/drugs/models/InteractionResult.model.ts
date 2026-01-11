import type { APITypes } from '@api';

interface InteractionResult {
  drug1: APITypes.Drugs.DrugInfo;
  drug2: APITypes.Drugs.DrugInfo;
  severity: APITypes.Drugs.DrugSeverity;
  description: string;
  recommendation: string;
}
export default InteractionResult;
