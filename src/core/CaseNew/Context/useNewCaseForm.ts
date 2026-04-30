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
  UseNewCaseFormReturn,
} from '#app/CaseNew/Context/useNewCaseForm.types';

function useNewCaseForm(): UseNewCaseFormReturn {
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
  }, []);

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
    if (!state.title.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: content('cases.new.enterTitle'),
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (!state.description.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: content('cases.new.enterDescription'),
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (!state.patientAge.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: content('cases.new.enterAge'),
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (state.symptoms.length === 0) {
      showModal({
        title: content('common.missingInformation'),
        message: content('cases.new.addSymptomRequired'),
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    dispatch({ type: 'setField', field: 'submitting', value: true });
    const result = await callAPI('cases$createCase', {
      params: undefined,
      body: {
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
      },
    });

    if (result.status === APIStatus.success && result.value) {
      await Storage.removeItem(Storage.keys.caseDraft);
      dispatch({ type: 'setField', field: 'submitting', value: false });
      router.replace(`/case/${result.value.id}` as never);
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
