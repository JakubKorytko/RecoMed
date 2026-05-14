import type { APITypes } from '@api';

type ExportCaseButtonProps = {
  caseData: APITypes.Cases.MedicalCase;
  currentUserRole?: string;
};

export type { ExportCaseButtonProps };
