import type { APITypes } from '@api';

type ExportCaseButtonProps = {
  caseData: APITypes.Cases.MedicalCaseDetail;
  currentUserRole?: string;
};

export type { ExportCaseButtonProps };
