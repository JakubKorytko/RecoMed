import type { APITypes } from '@api';

type CaseParticipantsProps = {
  caseData: APITypes.Cases.MedicalCaseDetail;
  onChanged: () => Promise<void>;
};

export type { CaseParticipantsProps };
