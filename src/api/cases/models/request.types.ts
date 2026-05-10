import type { CaseImageType, CaseStatus, PatientGender } from './types';

type CreateCaseRequest = {
  title: string;
  description: string;
  patientAge: number;
  patientGender: PatientGender;
  symptoms: string[];
  currentMedications: string[];
  diagnosis?: string;
  proposedTreatment?: string;
  tags: string[];
  isUrgent: boolean;
  consentToShare: boolean;
  isDeidentified: boolean;
  legalHold: boolean;
  images: {
    imageUrl: string;
    type: CaseImageType;
    description: string;
  }[];
};

type UpdateCaseRequest = {
  title?: string;
  description?: string;
  patientAge?: number;
  patientGender?: PatientGender;
  symptoms?: string[];
  currentMedications?: string[];
  diagnosis?: string;
  proposedTreatment?: string;
  tags?: string[];
  status?: CaseStatus;
  consentToShare?: boolean;
  isDeidentified?: boolean;
  legalHold?: boolean;
  isUrgent?: boolean;
  images?: {
    id?: number;
    delete?: boolean;
    type?: CaseImageType;
    description?: string;
    provenance?: Record<string, unknown>;
  }[];
};

export type { CreateCaseRequest, UpdateCaseRequest };
