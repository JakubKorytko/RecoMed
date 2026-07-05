import type { CaseStatus, PatientGender } from './types';
import type UserCard from '@api/endpoints/user/models/UserCard.model';

interface MedicalCaseBase {
  id: number;
  title: string;
  description: string;
  patientAge: number;
  patientGender: PatientGender;
  symptoms: string[];
  tags: string[];
  status: CaseStatus;
  author: UserCard;
  createdAt: string;
  views: number;
  likes: number;
  isUrgent: boolean;
}

export default MedicalCaseBase;
