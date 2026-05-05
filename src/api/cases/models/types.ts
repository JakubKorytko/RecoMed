import type { Refs } from '@src/refs';

type CaseStatus = Refs['case']['status'];

type PatientGender = Refs['patient']['gender'];

type CaseImageType = Refs['case']['imageTypeLabel'];
type CaseImageStatus = 'processing' | 'ready' | 'quarantine';

export type { CaseStatus, PatientGender, CaseImageType, CaseImageStatus };
