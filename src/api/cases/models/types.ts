import type { Refs } from '@src/refs';

type CaseStatus = Refs['case']['status'];

type PatientGender = Refs['patient']['gender'];

type CaseImageType = Refs['case']['imageTypeLabel'];
type CaseImageStatus = 'processing' | 'ready' | 'quarantine';
type RecommendationCreatedBy = 'ai' | 'doctor';
type RecommendationWarningState =
  | 'none'
  | 'missing_context'
  | 'high_risk_drug'
  | 'contraindicated';

export type {
  CaseStatus,
  PatientGender,
  CaseImageType,
  CaseImageStatus,
  RecommendationCreatedBy,
  RecommendationWarningState,
};
