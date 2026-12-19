import { reducer } from './state';
import type { NewCaseState } from './useNewCaseForm/types';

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
  submitFocus: null,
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

it('marks an existing image for removal instead of dropping it', () => {
  const added = reducer(baseState, { type: 'addImage', value: existingImage });
  const state = reducer(added, { type: 'removeImage', id: existingImage.id });

  expect(state.uploadedImages[0]?.markedForRemoval).toBe(true);
});

it('drops a pending image from the draft', () => {
  const added = reducer(baseState, { type: 'addImage', value: pendingImage });
  const state = reducer(added, { type: 'removeImage', id: pendingImage.id });

  expect(state.uploadedImages).toHaveLength(0);
});
