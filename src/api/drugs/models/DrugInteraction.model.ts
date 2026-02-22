import type { APITypes } from '@api';

interface DrugInteraction {
  drugId: string;
  drugName: string;
  severity: APITypes.Drugs.DrugSeverity;
  description: string;
}

export default DrugInteraction;
