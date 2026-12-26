import type { NewCaseAction } from '#app/CaseNew/Context/state';
import type { ActionDispatch, Dispatch } from 'react';
import type { APITypes } from '@api';
import type IMAGE_TYPE_ICONS from '#app/CaseNew/Context/helpers';
import type { UploadedImage } from '#app/CaseNew/types';
import type { FieldKey } from './validation';

type NewCaseLabels = {
  screenTitle: string;
  urgentTitle: string;
  urgentMessage: string;
  complianceTitle: string;
  consentToShareLabel: string;
  consentToShareMessage: string;
  isDeidentifiedLabel: string;
  isDeidentifiedMessage: string;
  legalHoldLabel: string;
  legalHoldMessage: string;
  caseTitleLabel: string;
  caseTitlePlaceholder: string;
  patientInfoTitle: string;
  ageLabel: string;
  genderLabel: string;
  clinicalDetailsTitle: string;
  symptomsTitle: string;
  addCustomSymptomPlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  currentMedicationsLabel: string;
  currentMedicationsPlaceholder: string;
  diagnosisLabel: string;
  diagnosisPlaceholder: string;
  treatmentLabel: string;
  treatmentPlaceholder: string;
  uploadLabel: string;
  uploadHint: string;
  tagsTitle: string;
  submitLabel: string;
  submittingLabel: string;
};

type UseNewCaseFormReturn = {
  labels: NewCaseLabels;
  symptomSuggestionList: string[];
  tagSuggestionList: string[];
  genderLabels: GenderLabels;
  imageTypeIcons: typeof IMAGE_TYPE_ICONS;
  state: NewCaseState;
  customSymptoms: string[];
  errors: Partial<Record<FieldKey, string>>;
  actions: NewCaseActions;
  savedLegalHold: boolean;
};

type GenderLabels = Record<APITypes.Cases.PatientGender, string>;

type NewCaseState = {
  title: string;
  description: string;
  patientAge: string;
  patientGender: APITypes.Cases.PatientGender;
  symptoms: string[];
  customSymptom: string;
  currentMedications: string;
  diagnosis: string;
  proposedTreatment: string;
  tags: string[];
  isUrgent: boolean;
  consentToShare: boolean;
  isDeidentified: boolean;
  legalHold: boolean;
  submitting: boolean;
  uploadedImages: UploadedImage[];
  submitFocus: SubmitFocus | null;
};

type SubmitFocus = { field: FieldKey; id: number };

type NewCasePersistedState = Omit<
  NewCaseState,
  'submitting' | 'customSymptom' | 'uploadedImages' | 'submitFocus'
>;

type NewCaseSubmissionPayload = Omit<
  NewCasePersistedState,
  'patientAge' | 'currentMedications'
> & {
  patientAge: number;
  currentMedications: string[];
};

type NewCaseActions = {
  setTitle: (value: string) => void;
  setDescription: (value: string) => void;
  setPatientAge: (value: string) => void;
  setPatientGender: (value: APITypes.Cases.PatientGender) => void;
  setCustomSymptom: (value: string) => void;
  setCurrentMedications: (value: string) => void;
  setDiagnosis: (value: string) => void;
  setProposedTreatment: (value: string) => void;
  setIsUrgent: (value: boolean) => void;
  setConsentToShare: (value: boolean) => void;
  setIsDeidentified: (value: boolean) => void;
  setLegalHold: (value: boolean) => void;
  handleUploadImage: () => void;
  dropImages: (assets: APITypes.Images.PickedImage[]) => void;
  replaceImage: (id: string) => void;
  toggleSymptom: (value: string) => void;
  addCustomSymptom: () => void;
  toggleTag: (value: string) => void;
  removeImage: (id: string) => void;
  handleBack: () => void;
  handleSubmit: () => Promise<void>;
  fillCase: (
    payload: NewCasePersistedState & {
      images: UploadedImage[];
    },
  ) => void;
};

type ExistingImageUpdatePayload = {
  id: number;
  delete?: boolean;
  type?: APITypes.Cases.CaseImageType;
  description?: string;
  provenance?: Record<string, unknown>;
};

type SubmitCaseArgs = {
  isEditMode: boolean;
  initialCase: APITypes.Cases.MedicalCaseDetail | null | undefined;
  commonPayload: NewCaseSubmissionPayload;
  existingImagesPayload: ExistingImageUpdatePayload[];
};

type UploadPendingImagesArgs = {
  images: UploadedImage[];
  caseId: string;
  dispatch: ActionDispatch<[action: NewCaseAction]>;
};

type UseNewCaseFormActionsArgs = {
  initialCase?: APITypes.Cases.MedicalCaseDetail | null;
  state: NewCaseState;
  dispatch: Dispatch<NewCaseAction>;
};

type UseNewCasePersistenceArgs = {
  initialCase?: APITypes.Cases.MedicalCaseDetail | null;
  state: NewCaseState;
  dispatch: Dispatch<NewCaseAction>;
};

export type {
  NewCaseLabels,
  NewCaseState,
  NewCasePersistedState,
  NewCaseActions,
  GenderLabels,
  SubmitFocus,
  UseNewCaseFormReturn,
  ExistingImageUpdatePayload,
  NewCaseSubmissionPayload,
  SubmitCaseArgs,
  UploadPendingImagesArgs,
  UseNewCaseFormActionsArgs,
  UseNewCasePersistenceArgs,
};
