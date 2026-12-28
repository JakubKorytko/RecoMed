import { APIStatus, APISessionCache } from '@api';
import { useAppRouter } from '@navigation';
import Storage from '@src/Storage';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import openSavedDetail from '@src/utils/openSavedDetail';
import {
  buildCommonPayload,
  buildExistingImagesPayload,
  changesContent,
  submitCase,
  uploadPendingImages,
} from './helpers';
import {
  getFieldErrors,
  getFirstErrorField,
  parsePatientAge,
} from './validation';
import useImageActions from './useImageActions';
import type { APITypes } from '@api';
import type { UploadedImage } from '#app/CaseNew/types';
import type { NewCasePersistedState, UseNewCaseFormActionsArgs } from './types';

const SCREEN_CHANGE_MS = 700;

function useNewCaseFormActions({
  initialCase,
  state,
  dispatch,
}: UseNewCaseFormActionsArgs) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();

  const { pickImage, dropImages, replaceImage } = useImageActions(dispatch);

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

  const showUploadFailedModal = () => {
    showModal({
      title: content('common.uploadFailedTitle'),
      message: content('common.uploadFailedMessage'),
      icon: 'alert-circle',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  // A draft is stored for a new case only, so an edit cannot promise one.
  const showRejectedModal = () => {
    showModal({
      title: content('cases.new.rejectedTitle'),
      message: content('cases.new.rejectedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const showSaveFailedModal = (isEditMode: boolean) => {
    showModal({
      title: content(
        isEditMode
          ? 'cases.new.editNotSavedTitle'
          : 'cases.new.draftSavedOfflineTitle',
      ),
      message: content(
        isEditMode
          ? 'cases.new.editNotSavedMessage'
          : 'cases.new.draftSavedOfflineMessage',
      ),
      icon: 'cloud-offline-outline',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleSubmit = async () => {
    const isEditMode = Boolean(initialCase?.id);
    const firstErrorField = getFirstErrorField(
      getFieldErrors({ state, isEditMode }),
    );
    if (firstErrorField) {
      dispatch({ type: 'submitFailed', field: firstErrorField });
      return;
    }

    if (
      initialCase?.status === 'approved' &&
      changesContent(
        initialCase,
        buildCommonPayload(state, parsePatientAge(state.patientAge)!),
        state.uploadedImages,
      )
    ) {
      showModal({
        title: content('cases.new.reopenTitle'),
        message: content('cases.new.reopenMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.warning,
        buttons: [
          {
            text: content('cases.new.reopenConfirm'),
            primary: true,
            onPress: () => {
              void save();
            },
          },
          { text: content('common.cancel'), style: 'cancel' },
        ],
      });
      return;
    }

    await save();
  };

  const save = async () => {
    const isEditMode = Boolean(initialCase?.id);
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
      // An answer from the server means the connection works and the content is the problem.
      if (result.status === APIStatus.failed) showRejectedModal();
      else showSaveFailedModal(isEditMode);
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

    // Editing a case leaves the draft of an unsent new one alone.
    if (!isEditMode) await Storage.removeItem(Storage.keys.caseDraft);
    // A new case clears the form, or the sent values would be saved as a draft again.
    dispatch(
      isEditMode
        ? { type: 'setField', field: 'submitting', value: false }
        : { type: 'reset' },
    );

    openSavedDetail(`/case/${caseId}`, isEditMode);

    if (uploadFailed) {
      // iOS drops a modal that is presented while the screens are changing.
      setTimeout(showUploadFailedModal, SCREEN_CHANGE_MS);
    }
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
    handleUploadImage: pickImage,
    dropImages,
    replaceImage,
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
