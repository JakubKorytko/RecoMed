import type { NewCaseAction } from './types';
import type { NewCaseState } from './useNewCaseForm/types';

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
  submitFocus: null,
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
    case 'submitFailed':
      return {
        ...state,
        submitFocus: {
          field: action.field,
          id: (state.submitFocus?.id ?? 0) + 1,
        },
      };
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
