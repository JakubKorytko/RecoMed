import { useRouter } from 'expo-router';
import { useEffect, useReducer } from 'react';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import Storage from '@src/Storage';
import { APIStatus, ImageUploader } from '@api';
import IMAGE_TYPE_ICONS from '#app/CaseNew/Context/helpers';
import { initialState, reducer } from '#app/CaseNew/Context/state';
import { JSONParse } from '@src/utils/parsers';
import useNewCaseContent from './useNewCaseContent';
import {
  mapCaseImageToDraft,
  parsePatientAge,
  createPendingImageDraft,
  buildCommonPayload,
  buildExistingImagesPayload,
  submitCase,
  validateSubmission,
  uploadPendingImages,
} from './helpers';
import type { APITypes } from '@api';
import type { NewCaseActions, UseNewCaseFormReturn } from './types';
import type { ContentPath } from '@src/content/types';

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

  const loadDraft = async () => {
    dispatch({ type: 'reset' });

    // Only load a local draft when we're in "create" mode (initialCase === null).
    // If `initialCase` is `undefined` (edit requested but data is pending) or an object
    // (edit with data), skip loading local draft to avoid overwriting server data.
    if (initialCase !== null) return;

    const draft = await Storage.getItem(Storage.keys.caseDraft);
    if (!draft) return;
    try {
      const parsed = JSONParse<Partial<typeof initialState>>(draft);
      (Object.keys(parsed) as (keyof typeof initialState)[]).forEach((key) => {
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
      });
    } catch {
      await Storage.removeItem(Storage.keys.caseDraft);
    }
  };

  const fillCase = () => {
    // If initialCase is provided (edit mode), populate state with its values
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
        images: initialCase.images.map(mapCaseImageToDraft),
      },
    });
  };

  const persistDraft = async () => {
    if (initialCase !== null) return;

    const { uploadedImages: _uploadedImages, ...persistedState } = state;
    const payload = {
      ...persistedState,
      submitting: false,
    };
    await Storage.setItem(Storage.keys.caseDraft, JSON.stringify(payload));
  };

  useEffect(() => {
    void loadDraft();
    void fillCase();
  }, [initialCase?.id]);

  useEffect(() => void persistDraft(), [state, initialCase?.id]);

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
