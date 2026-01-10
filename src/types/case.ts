import type { ContentPrimitiveValue } from '@src/content/types';
import type { User } from '@src/types/user';

type CaseStatus = keyof ContentPrimitiveValue<'cases.status'>;

interface MedicalCase {
  id: string;
  title: string;
  description: string;
  patientAge: number;
  patientGender: 'male' | 'female' | 'other';
  symptoms: string[];
  diagnosis?: string;
  currentMedications: string[];
  proposedTreatment?: string;
  images: CaseImage[];
  status: CaseStatus;
  author: User;
  contributors: User[];
  comments: CaseComment[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  views: number;
  likes: number;
  isUrgent: boolean;
}

interface CaseImage {
  id: string;
  url: string;
  type: 'xray' | 'mri' | 'ct' | 'ultrasound' | 'photo' | 'ecg' | 'pathology';
  description: string;
  uploadedAt: string;
}

interface CaseComment {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  isAcceptedAnswer: boolean;
  replies?: CaseComment[];
}

export type { MedicalCase, CaseStatus, CaseComment };
