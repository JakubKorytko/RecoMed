import type CaseImage from '@api/endpoints/cases/models/CaseImage.model';
import type CaseComment from '@api/endpoints/cases/models/CaseComment.model';
import type { CaseStatus, PatientGender } from './types';
import type { UserTypes } from '@api/endpoints/user';

interface MedicalCase {
  id: number;
  title: string;
  description: string;
  patientAge: number;
  patientGender: PatientGender;
  symptoms: string[];
  diagnosis?: string;
  currentMedications: string[];
  proposedTreatment?: string;
  images: CaseImage[];
  status: CaseStatus;
  allowedTransitions?: CaseStatus[];
  author: UserTypes.User;
  owner?: UserTypes.User | null;
  currentAssignee?: UserTypes.User | null;
  secondOpinionAssignee?: UserTypes.User | null;
  escalationReason?: string;
  contributors: UserTypes.User[];
  comments: CaseComment[];
  likedBy?: UserTypes.User[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  views: number;
  likes: number;
  isUrgent: boolean;
  consentToShare?: boolean;
  isDeidentified?: boolean;
  legalHold?: boolean;
  retentionUntil?: string | null;
  isEdited: boolean;
  editedAt?: string | null;
}

export default MedicalCase;
