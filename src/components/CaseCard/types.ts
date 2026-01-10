import type { MedicalCase } from '@src/types/case';

interface CaseCardProps {
  caseData: MedicalCase;
  onPress: () => void;
}

export type { CaseCardProps };
