import { APIStatus, callAPI, ImageUploader } from '@api';
import type { NewCaseAction } from '#app/CaseNew/Context/state';
import type { APITypes } from '@api';
import type {
  ExistingImageUpdatePayload,
  NewCaseState,
} from '#app/CaseNew/Context/useNewCaseForm/types';
import type { UploadedImage } from '#app/CaseNew/types';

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

const buildCommonPayload = (
  state: NewCaseState,
  patientAge: number,
): Omit<NewCaseState, 'patientAge' | 'currentMedications'> & {
  patientAge: number;
  currentMedications: string[];
} => ({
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

const validateSubmission = (state: NewCaseState, isEditMode: boolean) => {
  const submitErrorMessage = getSubmitErrorMessage(state);
  if (submitErrorMessage) return submitErrorMessage;

  const patientAge = parsePatientAge(state.patientAge);
  if (patientAge === null) return 'cases.new.enterAge';
  if (!isEditMode && !state.isDeidentified)
    return 'cases.new.isDeidentifiedRequiredMessage';

  return null;
};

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

const submitCase = async ({
  isEditMode,
  initialCase,
  commonPayload,
  existingImagesPayload,
}: {
  isEditMode: boolean;
  initialCase: APITypes.Cases.MedicalCase | null | undefined;
  commonPayload: Omit<NewCaseState, 'patientAge' | 'currentMedications'> & {
    patientAge: number;
    currentMedications: string[];
  };
  existingImagesPayload: ExistingImageUpdatePayload[];
}) => {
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
}: {
  images: UploadedImage[];
  caseId: string;
  dispatch: React.ActionDispatch<[action: NewCaseAction]>;
}) => {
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
  getSubmitErrorMessage,
  mapCaseImageToDraft,
  createPendingImageDraft,
  parsePatientAge,
  buildCommonPayload,
  validateSubmission,
  buildExistingImagesPayload,
  submitCase,
  uploadPendingImages,
};
