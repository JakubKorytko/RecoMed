import { reducer } from './state';
import type { NewCaseState } from './useNewCaseForm.types';

const baseState: NewCaseState = {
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

const existingImage = {
  id: 'case-image-1',
  name: 'Chest X-ray',
  type: 'xray',
  status: 'existing',
  caseImageId: 1,
  remoteUrl: 'http://example.test/image.jpg',
} as const;

const pendingImage = {
  id: 'pending-image-1',
  name: 'New upload',
  type: 'photo',
  status: 'pending',
  localUri: 'file:///tmp/image.jpg',
} as const;

const removedExisting = reducer(baseState, {
  type: 'addImage',
  value: existingImage,
});

const toggledExisting = reducer(removedExisting, {
  type: 'removeImage',
  id: existingImage.id,
});

if (!toggledExisting.uploadedImages[0]?.markedForRemoval) {
  throw new Error('Expected existing case image to toggle removal.');
}

const withPending = reducer(baseState, {
  type: 'addImage',
  value: pendingImage,
});

const removedPending = reducer(withPending, {
  type: 'removeImage',
  id: pendingImage.id,
});

if (removedPending.uploadedImages.length !== 0) {
  throw new Error('Expected pending image to be removed from draft state.');
}
