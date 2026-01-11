import type { APITypes } from '@api';
import type { CaseStatus, PatientGender } from './types';

interface MedicalCase {
  id: string;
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
  author: APITypes.User.User;
  contributors: APITypes.User.User[];
  comments: APITypes.Cases.CaseComment[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  views: number;
  likes: number;
  isUrgent: boolean;
}

export default MedicalCase;
