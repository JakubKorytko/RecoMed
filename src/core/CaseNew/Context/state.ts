import type { APITypes } from '@api';
import type { UploadedImage } from '#app/CaseNew/types';
import type { NewCaseState } from '#app/CaseNew/Context/useNewCaseForm.types';

type NewCaseAction =
  | { type: 'reset' }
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
  consentToShare: false,
  isDeidentified: false,
  legalHold: false,
  submitting: false,
  uploadedImages: [],
};

const reducer = (state: NewCaseState, action: NewCaseAction): NewCaseState => {
  switch (action.type) {
    case 'reset':
      return { ...initialState, uploadedImages: [] };
    case 'fillCase': {
      const { images, ...rest } = action.payload;
      return {
        ...state,
        ...rest,
        uploadedImages: images,
      };
    }
    case 'setField':
      return { ...state, [action.field]: action.value };
    case 'setPatientGender':
      return { ...state, patientGender: action.value };
    case 'setSymptoms':
      return { ...state, symptoms: action.value };
    case 'setTags':
      return { ...state, tags: action.value };
    case 'setImages':
      return {
        ...state,
        uploadedImages: action.value,
      };
    case 'addImage':
      return {
        ...state,
        uploadedImages: [...state.uploadedImages, action.value],
      };
    case 'updateImage':
      return {
        ...state,
        uploadedImages: state.uploadedImages.map((image) =>
          image.id === action.id ? { ...image, ...action.patch } : image,
        ),
      };
    case 'removeImage': {
      const targetImage = state.uploadedImages.find(
        (image) => image.id === action.id,
      );
      if (!targetImage) {
        return state;
      }
      if (targetImage.status === 'existing') {
        return {
          ...state,
          uploadedImages: state.uploadedImages.map((image) =>
            image.id === action.id
              ? { ...image, markedForRemoval: !image.markedForRemoval }
              : image,
          ),
        };
      }
      return {
        ...state,
        uploadedImages: state.uploadedImages.filter(
          (image) => image.id !== action.id,
        ),
      };
    }
    default:
      return state;
  }
};

export { initialState, reducer };
export type { NewCaseAction };
