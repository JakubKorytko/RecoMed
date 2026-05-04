import type { Refs } from '@src/refs';

type CaseStatus = Refs['case']['status'];
type WorkflowAction = Refs['case']['workflowAction'];

type PatientGender = Refs['patient']['gender'];

type CaseImageType = Refs['case']['imageTypeLabel'];
type CaseImageStatus = 'processing' | 'ready' | 'quarantine';

export type {
  CaseStatus,
  WorkflowAction,
  PatientGender,
  CaseImageType,
  CaseImageStatus,
};
