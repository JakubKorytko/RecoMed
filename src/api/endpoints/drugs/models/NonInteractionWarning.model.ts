import type { DrugSeverity } from './types';
import type DrugInfo from './DrugInfo.model';
import type ExternalDrugReference from './ExternalDrugReference.model';

interface NonInteractionWarning {
  drug: DrugInfo | ExternalDrugReference;
  severity: DrugSeverity;
  title: string;
  description: string;
  recommendation: string;
  source?: string;
}

export default NonInteractionWarning;
