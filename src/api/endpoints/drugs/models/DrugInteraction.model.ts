import type { DrugSeverity } from '@api/endpoints/drugs/models/types';

interface DrugInteraction {
  drugId: string;
  drugName: string;
  severity: DrugSeverity;
  description: string;
}

export default DrugInteraction;
