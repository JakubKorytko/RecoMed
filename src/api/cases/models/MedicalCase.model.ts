import type { APITypes } from '@api';
import type { CaseStatus, PatientGender } from './types';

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
  images: APITypes.Cases.CaseImage[];
  status: CaseStatus;
  allowedTransitions?: CaseStatus[];
  author: APITypes.User.User;
  owner?: APITypes.User.User | null;
  currentAssignee?: APITypes.User.User | null;
  secondOpinionAssignee?: APITypes.User.User | null;
  escalationReason?: string;
  contributors: APITypes.User.User[];
  comments: APITypes.Cases.CaseComment[];
  likedBy?: APITypes.User.User[];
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
