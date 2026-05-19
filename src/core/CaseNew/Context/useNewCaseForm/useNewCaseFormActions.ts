import { APIStatus, ImageUploader, APISessionCache } from '@api';
import { useAppRouter } from '@navigation';
import Storage from '@src/Storage';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import {
  buildCommonPayload,
  buildExistingImagesPayload,
  createPendingImageDraft,
  parsePatientAge,
  submitCase,
  uploadPendingImages,
  validateSubmission,
} from './helpers';
import type { APITypes } from '@api';
import type { ContentPath } from '@src/content/types';
import type { UploadedImage } from '#app/CaseNew/types';
import type { NewCasePersistedState, UseNewCaseFormActionsArgs } from './types';

function useNewCaseFormActions({
  initialCase,
  state,
  dispatch,
}: UseNewCaseFormActionsArgs) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();
  const modals = contentGroup('cases.new.modals');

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

  const showValidationError = (messageKey: ContentPath) => {
    showModal({
      title: content('common.missingInformation'),
      message: content(messageKey),
      icon: 'alert-circle',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const showUploadFailedModal = () => {
    showModal({
      title: content('common.uploadFailedTitle'),
      message: content('common.uploadFailedMessage'),
      icon: 'alert-circle',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const showOfflineModal = () => {
    showModal({
      title: content('cases.new.draftSavedOfflineTitle'),
      message: content('cases.new.draftSavedOfflineMessage'),
      icon: 'cloud-offline-outline',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleSubmit = async () => {
    const isEditMode = Boolean(initialCase?.id);
    const error = validateSubmission(state, isEditMode);
    if (error) {
      showValidationError(error);
      return;
    }

    dispatch({ type: 'setField', field: 'submitting', value: true });

    const patientAge = parsePatientAge(state.patientAge)!;
    const commonPayload = buildCommonPayload(state, patientAge);
    const existingImagesPayload = isEditMode
      ? buildExistingImagesPayload(state.uploadedImages)
      : [];

    const result = await submitCase({
      isEditMode,
      initialCase,
      commonPayload,
      existingImagesPayload,
    });

    if (result.status !== APIStatus.success || !result.value) {
      dispatch({ type: 'setField', field: 'submitting', value: false });
      showOfflineModal();
      return;
    }

    const caseId = isEditMode
      ? String(initialCase!.id)
      : String(result.value.id);
    APISessionCache.invalidateCaseData(caseId);
    APISessionCache.invalidateCommunityStats();

    const uploadFailed = await uploadPendingImages({
      images: state.uploadedImages,
      caseId,
      dispatch,
    });

    await Storage.removeItem(Storage.keys.caseDraft);
    dispatch({ type: 'setField', field: 'submitting', value: false });

    if (uploadFailed) {
      showUploadFailedModal();
    }

    router.replace(`/case/${caseId}`);
  };

  const actions = {
    setTitle: (value: string) =>
      dispatch({ type: 'setField', field: 'title', value }),
    setDescription: (value: string) =>
      dispatch({ type: 'setField', field: 'description', value }),
    setPatientAge: (value: string) =>
      dispatch({ type: 'setField', field: 'patientAge', value }),
    setPatientGender: (value: APITypes.Cases.PatientGender) =>
      dispatch({ type: 'setPatientGender', value }),
    setCustomSymptom: (value: string) =>
      dispatch({ type: 'setField', field: 'customSymptom', value }),
    setCurrentMedications: (value: string) =>
      dispatch({ type: 'setField', field: 'currentMedications', value }),
    setDiagnosis: (value: string) =>
      dispatch({ type: 'setField', field: 'diagnosis', value }),
    setProposedTreatment: (value: string) =>
      dispatch({ type: 'setField', field: 'proposedTreatment', value }),
    setIsUrgent: (value: boolean) =>
      dispatch({ type: 'setField', field: 'isUrgent', value }),
    setConsentToShare: (value: boolean) =>
      dispatch({ type: 'setField', field: 'consentToShare', value }),
    setIsDeidentified: (value: boolean) =>
      dispatch({ type: 'setField', field: 'isDeidentified', value }),
    setLegalHold: (value: boolean) =>
      dispatch({ type: 'setField', field: 'legalHold', value }),
    fillCase: (payload: NewCasePersistedState & { images: UploadedImage[] }) =>
      dispatch({ type: 'fillCase', payload }),
    handleUploadImage,
    replaceImage: (id: string) => void queuePickedImage(id),
    toggleSymptom,
    addCustomSymptom,
    toggleTag,
    removeImage: (id: string) => {
      dispatch({ type: 'removeImage', id });
    },
    handleBack: () => {
      router.back();
    },
    handleSubmit,
  };

  return { actions };
}

export default useNewCaseFormActions;
