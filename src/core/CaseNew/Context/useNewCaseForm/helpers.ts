import { ImageUploader } from '@api';
import type { UploadedImage } from '#app/CaseNew/types';
import type { NewCaseState } from '#app/CaseNew/Context/useNewCaseForm/types';
import type { APITypes } from '@api';

const getSubmitErrorMessage = (state: NewCaseState) => {
  if (!state.title.trim()) return 'cases.new.enterTitle' as const;
  if (!state.description.trim()) return 'cases.new.enterDescription' as const;
  if (!state.patientAge.trim()) return 'cases.new.enterAge' as const;
  if (!/^\d+$/.test(state.patientAge.trim()))
    return 'cases.new.enterAge' as const;
  if (state.symptoms.length === 0)
    return 'cases.new.addSymptomRequired' as const;
  return null;
};

const mapCaseImageToDraft = (
  image: APITypes.Cases.CaseImage,
): UploadedImage => ({
  id: `case-image-${image.id}`,
  name: image.description || image.type,
  type: image.type,
  status: 'existing',
  caseImageId: image.id,
  remoteUrl: image.url,
  mimeType: 'image/*',
  progress: 1,
});

const createPendingImageDraft = (
  asset: Awaited<ReturnType<typeof ImageUploader.pickImageFromLibrary>>,
  type: APITypes.Cases.CaseImageType = 'photo',
): UploadedImage | null => {
  if (!asset) return null;

  ImageUploader.validateUploadSize('caseAttachments', asset.size);

  return {
    id: `pending-image-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: asset.name,
    type,
    status: 'pending',
    localUri: asset.uri,
    fileSize: asset.size ?? undefined,
    mimeType: asset.mimeType,
    progress: 0,
  };
};

const parsePatientAge = (value: string) => {
  const normalized = value.trim();
  if (!normalized) return null;
  if (!/^\d+$/.test(normalized)) return null;
  const parsed = Number.parseInt(normalized, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

export {
  getSubmitErrorMessage,
  mapCaseImageToDraft,
  createPendingImageDraft,
  parsePatientAge,
};
