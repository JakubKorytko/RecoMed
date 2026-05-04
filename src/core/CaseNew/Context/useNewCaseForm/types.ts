import type { APITypes } from '@api';
import type IMAGE_TYPE_ICONS from '#app/CaseNew/Context/helpers';
import type { UploadedImage } from '#app/CaseNew/types';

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
  agePlaceholder: string;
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
  imagesTitle: string;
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
  genderLabels: Record<APITypes.Cases.PatientGender, string>;
  imageTypeIcons: typeof IMAGE_TYPE_ICONS;
  state: NewCaseState;
  customSymptoms: string[];
  actions: NewCaseActions;
};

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
  replaceImage: (id: string) => void;
  toggleSymptom: (value: string) => void;
  addCustomSymptom: () => void;
  toggleTag: (value: string) => void;
  removeImage: (id: string) => void;
  handleBack: () => void;
  handleSubmit: () => Promise<void>;
  fillCase: (
    payload: Omit<
      NewCaseState,
      'submitting' | 'customSymptom' | 'uploadedImages'
    > & {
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

type NewCaseImagePayload = {
  imageUrl: string;
  type: APITypes.Cases.CaseImageType;
  description: string;
};

export type {
  NewCaseLabels,
  NewCaseState,
  NewCaseActions,
  UseNewCaseFormReturn,
  NewCaseImagePayload,
  ExistingImageUpdatePayload,
};
