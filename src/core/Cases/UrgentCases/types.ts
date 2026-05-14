import type { APITypes } from '@api';

type UrgentCasesProps = {
  onPress: () => void;
  cases: APITypes.Cases.MedicalCase[];
};

export type { UrgentCasesProps };
