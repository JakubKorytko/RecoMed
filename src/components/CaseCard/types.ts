import type { APITypes } from '@api';

interface CaseCardProps {
  caseData: APITypes.Cases.MedicalCase;
  onPress: () => void;
}

export type { CaseCardProps };
