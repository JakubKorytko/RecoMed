import { useRouter } from 'expo-router';
import { useEffect, useReducer } from 'react';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import Storage from '@src/Storage';
import { APIStatus, callAPI, ImageUploader } from '@api';
import IMAGE_TYPE_ICONS from '#app/CaseNew/Context/helpers';
import { initialState, reducer } from '#app/CaseNew/Context/state';
import useNewCaseContent from '#app/CaseNew/Context/useNewCaseContent';
import type { APITypes } from '@api';
import type { UploadedImage } from '#app/CaseNew/types';
import type {
  NewCaseActions,
  NewCaseState,
  UseNewCaseFormReturn,
} from '#app/CaseNew/Context/useNewCaseForm.types';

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

function useNewCaseForm(
  initialCase?: APITypes.Cases.MedicalCase | null,
): UseNewCaseFormReturn {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const {
    labels,
    genderLabels,
    modals,
    symptomSuggestionList,
    tagSuggestionList,
    content,
  } = useNewCaseContent(Boolean(initialCase && initialCase.id));

  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: 'reset' });

    // Only load a local draft when we're in "create" mode (initialCase === null).
    // If `initialCase` is `undefined` (edit requested but data pending) or an object
    // (edit with data), skip loading local draft to avoid overwriting server data.
    if (initialCase !== null) return;

    const loadDraft = async () => {
      const draft = await Storage.getItem(Storage.keys.caseDraft);
      if (!draft) return;
      try {
        const parsed = JSON.parse(draft) as Partial<typeof initialState>;
        (Object.keys(parsed) as (keyof typeof initialState)[]).forEach(
          (key) => {
            const value = parsed[key];
            if (value !== undefined) {
              if (key === 'patientGender') {
                dispatch({
                  type: 'setPatientGender',
                  value: value as APITypes.Cases.PatientGender,
                });
                return;
              }
              if (key === 'symptoms') {
                dispatch({ type: 'setSymptoms', value: value as string[] });
                return;
              }
              if (key === 'tags') {
                dispatch({ type: 'setTags', value: value as string[] });
                return;
              }
              if (key === 'uploadedImages') {
                // Attachment queues are session-only to avoid stale images
                // leaking into a future case after reload.
                return;
              }
              dispatch({
                type: 'setField',
                field: key,
                value: value as string | boolean,
              });
            }
          },
        );
      } catch {
        await Storage.removeItem(Storage.keys.caseDraft);
      }
    };
    void loadDraft();
  }, [initialCase?.id]);

  // If initialCase is provided (edit mode), populate state with its values
  useEffect(() => {
    if (!initialCase) return;

    dispatch({
      type: 'fillCase',
      payload: {
        title: initialCase.title,
        description: initialCase.description,
        patientAge: String(initialCase.patientAge),
        patientGender: initialCase.patientGender,
        symptoms: initialCase.symptoms,
        currentMedications: initialCase.currentMedications.join('\n'),
        diagnosis: initialCase.diagnosis ?? '',
        proposedTreatment: initialCase.proposedTreatment ?? '',
        tags: initialCase.tags,
        isUrgent: initialCase.isUrgent,
        consentToShare: Boolean(initialCase.consentToShare),
        isDeidentified: Boolean(initialCase.isDeidentified),
        legalHold: Boolean(initialCase.legalHold),
        images: (initialCase.images ?? []).map(mapCaseImageToDraft),
      },
    });
  }, [initialCase?.id]);

  useEffect(() => {
    if (initialCase !== null) return;

    const persistDraft = async () => {
      const { uploadedImages: _uploadedImages, ...persistedState } = state;
      const payload = {
        ...persistedState,
        submitting: false,
      };
      await Storage.setItem(Storage.keys.caseDraft, JSON.stringify(payload));
    };
    void persistDraft();
  }, [state, initialCase?.id]);
  const queuePickedImage = async (replaceImageId?: string) => {
    try {
      const asset = await ImageUploader.pickImageFromLibrary();
      const draft = createPendingImageDraft(asset);
      if (!draft) return;

      if (replaceImageId) {
        dispatch({ type: 'removeImage', id: replaceImageId });
      }
      dispatch({ type: 'addImage', value: draft });
    } catch (error) {
      showModal({
        title: content('common.uploadFailedTitle'),
        message:
          error instanceof Error
            ? error.message
            : content('common.uploadFailedMessage'),
        icon: 'alert-circle',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
    }
  };

  const handleUploadImage = () => {
    showModal({
      title: modals.uploadMedicalImage,
      message: content('common.chooseFromLibrary'),
      icon: 'image-outline',
      iconColor: colors.primary[500],
      buttons: [
        {
          text: content('common.chooseFromLibrary'),
          primary: true,
          onPress: () => {
            void queuePickedImage();
          },
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const replaceImage = (id: string) => {
    void queuePickedImage(id);
  };

  const removeImage = (id: string) => {
    dispatch({ type: 'removeImage', id });
  };

  const toggleSymptom = (symptom: string) => {
    dispatch({
      type: 'setSymptoms',
      value: state.symptoms.includes(symptom)
        ? state.symptoms.filter((item) => item !== symptom)
        : [...state.symptoms, symptom],
    });
  };

  const addCustomSymptom = () => {
    const trimmed = state.customSymptom.trim().toLowerCase();
    if (trimmed && !state.symptoms.includes(trimmed)) {
      dispatch({ type: 'setSymptoms', value: [...state.symptoms, trimmed] });
      dispatch({ type: 'setField', field: 'customSymptom', value: '' });
    }
  };

  const toggleTag = (tag: string) => {
    dispatch({
      type: 'setTags',
      value: state.tags.includes(tag)
        ? state.tags.filter((item) => item !== tag)
        : [...state.tags, tag],
    });
  };

  const handleSubmit = async () => {
    const submitErrorMessage = getSubmitErrorMessage(state);

    if (!!submitErrorMessage) {
      showModal({
        title: content('common.missingInformation'),
        message: content(submitErrorMessage),
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    dispatch({ type: 'setField', field: 'submitting', value: true });
    const patientAge = parsePatientAge(state.patientAge);
    if (patientAge === null) {
      dispatch({ type: 'setField', field: 'submitting', value: false });
      showModal({
        title: content('common.missingInformation'),
        message: content('cases.new.enterAge'),
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    const isEditMode = Boolean(initialCase && initialCase.id);
    const existingImagesPayload: ExistingImageUpdatePayload[] = isEditMode
      ? state.uploadedImages.reduce<ExistingImageUpdatePayload[]>(
          (accumulator, image) => {
            if (image.status !== 'existing' || !image.caseImageId) {
              return accumulator;
            }

            accumulator.push(
              image.markedForRemoval
                ? { id: image.caseImageId, delete: true }
                : {
                    id: image.caseImageId,
                    type: image.type,
                    description: image.name,
                  },
            );
            return accumulator;
          },
          [],
        )
      : [];

    const commonPayload = {
      title: state.title.trim(),
      description: state.description.trim(),
      patientAge,
      patientGender: state.patientGender,
      symptoms: state.symptoms,
      currentMedications: state.currentMedications
        .split('\n')
        .map((m) => m.trim())
        .filter(Boolean),
      diagnosis: state.diagnosis.trim() || undefined,
      proposedTreatment: state.proposedTreatment.trim() || undefined,
      tags: state.tags,
      isUrgent: state.isUrgent,
      consentToShare: state.consentToShare,
      isDeidentified: state.isDeidentified,
      legalHold: state.legalHold,
    };

    const result = isEditMode
      ? await callAPI('cases$updateCase', {
          params: { caseId: String(initialCase!.id) },
          body: {
            ...commonPayload,
            images: existingImagesPayload,
          },
        })
      : await callAPI('cases$createCase', {
          params: undefined,
          body: {
            ...commonPayload,
            images: [] as NewCaseImagePayload[],
          },
        });

    if (result.status === APIStatus.success && result.value) {
      const caseId = isEditMode
        ? String(initialCase!.id)
        : String(result.value.id);
      const pendingUploads = state.uploadedImages.filter(
        (image) => image.status === 'pending' && image.localUri,
      );
      let uploadFailed = false;

      for (const pendingImage of pendingUploads) {
        try {
          dispatch({
            type: 'updateImage',
            id: pendingImage.id,
            patch: { status: 'uploading', progress: 0 },
          });

          const asset = {
            uri: pendingImage.localUri!,
            name: pendingImage.name,
            mimeType: pendingImage.mimeType ?? 'image/jpeg',
            size: pendingImage.fileSize ?? null,
          };

          const extraFields = {
            type: pendingImage.type,
            description: pendingImage.name,
          };

          await ImageUploader.upload(
            'caseAttachments',
            {
              asset,
              extraFields,
              params: {
                caseId,
              },
            },
            (progress) => {
              dispatch({
                type: 'updateImage',
                id: pendingImage.id,
                patch: { status: 'uploading', progress },
              });
            },
          );

          dispatch({
            type: 'updateImage',
            id: pendingImage.id,
            patch: { status: 'uploaded', progress: 1 },
          });
        } catch (error) {
          uploadFailed = true;
          dispatch({
            type: 'updateImage',
            id: pendingImage.id,
            patch: { status: 'failed', progress: 0 },
          });
          console.error('Case attachment upload failed', error);
        }
      }

      await Storage.removeItem(Storage.keys.caseDraft);
      dispatch({ type: 'setField', field: 'submitting', value: false });
      if (uploadFailed) {
        showModal({
          title: content('common.uploadFailedTitle'),
          message: content('common.uploadFailedMessage'),
          icon: 'alert-circle',
          iconColor: colors.error,
          buttons: [{ text: content('common.ok'), primary: true }],
        });
      }
      router.replace(`/case/${caseId}` as never);
      return;
    }

    dispatch({ type: 'setField', field: 'submitting', value: false });
    showModal({
      title: content('cases.new.draftSavedOfflineTitle'),
      message: content('cases.new.draftSavedOfflineMessage'),
      icon: 'cloud-offline-outline',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleBack = () => {
    router.back();
  };

  const customSymptoms = state.symptoms.filter(
    (symptom) => !symptomSuggestionList.includes(symptom),
  );

  const actions: NewCaseActions = {
    setTitle: (value) => dispatch({ type: 'setField', field: 'title', value }),
    setDescription: (value) =>
      dispatch({ type: 'setField', field: 'description', value }),
    setPatientAge: (value) =>
      dispatch({ type: 'setField', field: 'patientAge', value }),
    setPatientGender: (value) => dispatch({ type: 'setPatientGender', value }),
    setCustomSymptom: (value) =>
      dispatch({ type: 'setField', field: 'customSymptom', value }),
    setCurrentMedications: (value) =>
      dispatch({ type: 'setField', field: 'currentMedications', value }),
    setDiagnosis: (value) =>
      dispatch({ type: 'setField', field: 'diagnosis', value }),
    setProposedTreatment: (value) =>
      dispatch({ type: 'setField', field: 'proposedTreatment', value }),
    setIsUrgent: (value) =>
      dispatch({ type: 'setField', field: 'isUrgent', value }),
    setConsentToShare: (value) =>
      dispatch({ type: 'setField', field: 'consentToShare', value }),
    setIsDeidentified: (value) =>
      dispatch({ type: 'setField', field: 'isDeidentified', value }),
    setLegalHold: (value) =>
      dispatch({ type: 'setField', field: 'legalHold', value }),
    fillCase: (payload) => dispatch({ type: 'fillCase', payload }),
    handleUploadImage,
    replaceImage,
    toggleSymptom,
    addCustomSymptom,
    toggleTag,
    removeImage,
    handleBack,
    handleSubmit,
  };

  return {
    labels,
    symptomSuggestionList,
    tagSuggestionList,
    genderLabels,
    imageTypeIcons: IMAGE_TYPE_ICONS,
    state,
    customSymptoms,
    actions,
  };
}

export default useNewCaseForm;
export type { UseNewCaseFormReturn };
