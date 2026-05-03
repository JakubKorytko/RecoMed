import type { APITypes } from '@api';
import type { UploadedImage } from '#app/CaseNew/types';
import type { NewCaseState } from '#app/CaseNew/Context/useNewCaseForm.types';

type NewCaseAction =
  | { type: 'setField'; field: keyof NewCaseState; value: string | boolean }
  | { type: 'setPatientGender'; value: APITypes.Cases.PatientGender }
  | { type: 'setSymptoms'; value: string[] }
  | { type: 'setTags'; value: string[] }
  | { type: 'addImage'; value: UploadedImage }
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
      };
    };

const initialState: NewCaseState = {
  title: '',
  description: '',
  patientAge: '',
  patientGender: 'male',
  symptoms: [],
  customSymptom: '',
  currentMedications: '',
  diagnosis: '',
  proposedTreatment: '',
  tags: [],
  isUrgent: false,
  submitting: false,
  uploadedImages: [],
};

const reducer = (state: NewCaseState, action: NewCaseAction): NewCaseState => {
  switch (action.type) {
    case 'fillCase':
      return { ...state, ...action.payload };
    case 'setField':
      return { ...state, [action.field]: action.value };
    case 'setPatientGender':
      return { ...state, patientGender: action.value };
    case 'setSymptoms':
      return { ...state, symptoms: action.value };
    case 'setTags':
      return { ...state, tags: action.value };
    case 'addImage':
      return {
        ...state,
        uploadedImages: [...state.uploadedImages, action.value],
      };
    case 'removeImage':
      return {
        ...state,
        uploadedImages: state.uploadedImages.filter(
          (image) => image.id !== action.id,
        ),
      };
    default:
      return state;
  }
};

export { initialState, reducer };
export type { NewCaseAction };
