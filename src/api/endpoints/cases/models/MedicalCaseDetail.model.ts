import type CaseImage from './CaseImage.model';
import type CaseComment from './CaseComment.model';
import type MedicalCaseBase from './MedicalCaseBase.model';
import type { CaseStatus } from './types';
import type UserCard from '@api/endpoints/user/models/UserCard.model';

/** Case detail and create/update responses (matches API MedicalCaseSerializer). */
interface MedicalCaseDetail extends MedicalCaseBase {
  diagnosis?: string;
  currentMedications: string[];
  proposedTreatment?: string;
  images: CaseImage[];
  allowedTransitions: CaseStatus[];
  owner: UserCard | null;
  currentAssignee: UserCard | null;
  secondOpinionAssignee: UserCard | null;
  contributors: UserCard[];
  comments: CaseComment[];
  liked: boolean;
  updatedAt: string;
  consentToShare?: boolean;
  isDeidentified?: boolean;
  legalHold?: boolean;
  isEdited: boolean;
  editedAt?: string | null;
}

export default MedicalCaseDetail;
