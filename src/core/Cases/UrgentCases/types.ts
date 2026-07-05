import type { APITypes } from '@api';

type UrgentCasesProps = {
  onPress: () => void;
  cases: APITypes.Cases.MedicalCaseListItem[];
};

export type { UrgentCasesProps };
