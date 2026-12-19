import type { ReactNode } from 'react';
import type { APITypes } from '@api';
import type { Ionicon } from '@src/types/misc';
import type { NewCaseState } from '#app/CaseNew/Context/useNewCaseForm/types';
import type { UploadedImage } from '#app/CaseNew/types';
import type { FieldKey } from '#app/CaseNew/Context/useNewCaseForm/validation';

type ImageTypeIcons = Record<APITypes.Cases.CaseImageType, Ionicon>;

type CaseNewProviderProps = {
  children: ReactNode;
  // Accept `undefined` to represent "edit requested but data pending";
  // keep `null` to mean create mode and object to mean edit-with-data.
  initialCase?: APITypes.Cases.MedicalCaseDetail | null;
};

type NewCaseAction =
  | { type: 'reset' }
  | { type: 'submitFailed'; field: FieldKey }
  | { type: 'setField'; field: keyof NewCaseState; value: string | boolean }
  | { type: 'setPatientGender'; value: APITypes.Cases.PatientGender }
  | { type: 'setSymptoms'; value: string[] }
  | { type: 'setTags'; value: string[] }
  | { type: 'setImages'; value: UploadedImage[] }
  | { type: 'addImage'; value: UploadedImage }
  | { type: 'updateImage'; id: string; patch: Partial<UploadedImage> }
  | { type: 'removeImage'; id: string }
  | {
      type: 'fillCase';
      payload: {
        title: string;
        description: string;
        patientAge: string;
        patientGender: APITypes.Cases.PatientGender;
        symptoms: string[];
        currentMedications: string;
        diagnosis: string;
        proposedTreatment: string;
        tags: string[];
        isUrgent: boolean;
        consentToShare: boolean;
        isDeidentified: boolean;
        legalHold: boolean;
        images: UploadedImage[];
      };
    };

export type { CaseNewProviderProps, ImageTypeIcons, NewCaseAction };
