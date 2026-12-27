import { APIStatus, callAPI, ImageUploader } from '@api';
import type { APITypes } from '@api';
import type {
  ExistingImageUpdatePayload,
  NewCaseState,
  NewCaseSubmissionPayload,
  SubmitCaseArgs,
  UploadPendingImagesArgs,
} from '#app/CaseNew/Context/useNewCaseForm/types';
import type { UploadedImage } from '#app/CaseNew/types';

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
  asset: APITypes.Images.PickedImage | null,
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

const buildCommonPayload = (
  state: NewCaseState,
  patientAge: number,
): NewCaseSubmissionPayload => ({
  ...state,
  title: state.title.trim(),
  description: state.description.trim(),
  patientAge,
  patientGender: state.patientGender,
  symptoms: state.symptoms,
  currentMedications: state.currentMedications
    .split('\n')
    .map((m) => m.trim())
    .filter(Boolean),
  diagnosis: state.diagnosis.trim(),
  proposedTreatment: state.proposedTreatment.trim(),
  tags: state.tags,
  isUrgent: state.isUrgent,
  consentToShare: state.consentToShare,
  isDeidentified: state.isDeidentified,
  legalHold: state.legalHold,
});

const buildExistingImagesPayload = (images: UploadedImage[]) =>
  images.reduce<ExistingImageUpdatePayload[]>((acc, image) => {
    if (image.status !== 'existing' || !image.caseImageId) return acc;

    acc.push(
      image.markedForRemoval
        ? { id: image.caseImageId, delete: true }
        : {
            id: image.caseImageId,
            type: image.type,
            description: image.name,
          },
    );

    return acc;
  }, []);

// Mirrors what the server counts as a change that reopens an approved case.
const changesContent = (
  saved: APITypes.Cases.MedicalCaseDetail,
  payload: NewCaseSubmissionPayload,
  images: UploadedImage[],
) => {
  const snapshot = (source: typeof payload | typeof saved) =>
    JSON.stringify([
      source.title.trim(),
      source.description.trim(),
      Number(source.patientAge),
      source.patientGender,
      source.diagnosis?.trim() ?? '',
      source.proposedTreatment?.trim() ?? '',
      source.symptoms,
      source.currentMedications,
      source.tags,
      Boolean(source.consentToShare),
      Boolean(source.isDeidentified),
      Boolean(source.isUrgent),
    ]);
  const kept = images.filter((image) => !image.markedForRemoval);

  return (
    snapshot(saved) !== snapshot(payload) ||
    kept.length !== saved.images.length ||
    kept.some((image) => image.status !== 'existing')
  );
};

const submitCase = async ({
  isEditMode,
  initialCase,
  commonPayload,
  existingImagesPayload,
}: SubmitCaseArgs) => {
  if (!isEditMode) {
    return callAPI('cases$createCase', {
      body: {
        ...commonPayload,
        images: [],
      },
    });
  }

  if (!initialCase) {
    return {
      status: APIStatus.fatal,
      value: null,
    };
  }

  return callAPI('cases$updateCase', {
    params: { caseId: String(initialCase.id) },
    body: {
      ...commonPayload,
      images: existingImagesPayload,
    },
  });
};

const uploadPendingImages = async ({
  images,
  caseId,
  dispatch,
}: UploadPendingImagesArgs) => {
  let uploadFailed = false;

  const pendingUploads = images.filter(
    (img) => img.status === 'pending' && img.localUri,
  );

  for (const image of pendingUploads) {
    try {
      dispatch({
        type: 'updateImage',
        id: image.id,
        patch: { status: 'uploading', progress: 0 },
      });

      await ImageUploader.upload(
        'caseAttachments',
        {
          asset: {
            uri: image.localUri ?? '',
            name: image.name,
            mimeType: image.mimeType ?? 'image/jpeg',
            size: image.fileSize ?? null,
          },
          extraFields: {
            type: image.type,
            description: image.name,
          },
          params: { caseId },
        },
        (progress) => {
          dispatch({
            type: 'updateImage',
            id: image.id,
            patch: { status: 'uploading', progress },
          });
        },
      );

      dispatch({
        type: 'updateImage',
        id: image.id,
        patch: { status: 'uploaded', progress: 1 },
      });
    } catch (error) {
      uploadFailed = true;
      dispatch({
        type: 'updateImage',
        id: image.id,
        patch: { status: 'failed', progress: 0 },
      });
      console.error('Case attachment upload failed', error);
    }
  }

  return uploadFailed;
};

export {
  mapCaseImageToDraft,
  createPendingImageDraft,
  buildCommonPayload,
  buildExistingImagesPayload,
  submitCase,
  changesContent,
  uploadPendingImages,
};
