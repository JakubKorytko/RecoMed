import type { APITypes } from '@api';

interface CaseCardProps {
  caseData: APITypes.Cases.MedicalCaseListItem;
  onPress: () => void;
}

export type { CaseCardProps };
