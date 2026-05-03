import { useRouter } from 'expo-router';
import { useEffect, useReducer } from 'react';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import Storage from '@src/Storage';
import { APIStatus, callAPI } from '@api';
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

const getSubmitErrorMessage = (state: NewCaseState) => {
  if (!state.title.trim()) return 'cases.new.enterTitle' as const;
  if (!state.description.trim()) return 'cases.new.enterDescription' as const;
  if (!state.patientAge.trim()) return 'cases.new.enterAge' as const;
  if (state.symptoms.length === 0)
    return 'cases.new.addSymptomRequired' as const;
  return null;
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
  } = useNewCaseContent();

  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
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
                (value as UploadedImage[]).forEach((img) => {
                  dispatch({ type: 'addImage', value: img });
                });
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
  }, [initialCase]);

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
      },
    });

    // Note: images from API are not mapped into uploadedImages here; upload flow left unchanged
  }, [initialCase]);

  useEffect(() => {
    const persistDraft = async () => {
      const payload = {
        ...state,
        submitting: false,
      };
      await Storage.setItem(Storage.keys.caseDraft, JSON.stringify(payload));
    };
    void persistDraft();
  }, [state]);
  const handleUploadImage = () => {
    showModal({
      title: modals.uploadMedicalImage,
      message: content('cases.new.imageUploadNotAvailable'),
      icon: 'camera-outline',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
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
    let result;
    const bodyPayload = {
      title: state.title.trim(),
      description: state.description.trim(),
      patientAge: Number(state.patientAge),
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
      images: state.uploadedImages.map((image) => ({
        imageUrl: '',
        type: image.type,
        description: image.name,
      })),
    };

    if (initialCase && initialCase.id) {
      result = await callAPI('cases$updateCase', {
        params: { caseId: String(initialCase.id) },
        body: bodyPayload,
      });
    } else {
      result = await callAPI('cases$createCase', {
        params: undefined,
        body: bodyPayload,
      });
    }

    if (result.status === APIStatus.success && result.value) {
      await Storage.removeItem(Storage.keys.caseDraft);
      dispatch({ type: 'setField', field: 'submitting', value: false });
      const destId =
        initialCase && initialCase.id ? initialCase.id : result.value.id;
      router.replace(`/case/${destId}` as never);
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
    fillCase: (payload) => dispatch({ type: 'fillCase', payload }),
    handleUploadImage,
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
