import { useRouter } from 'expo-router';
import { useReducer } from 'react';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import IMAGE_TYPE_ICONS from '#app/CaseNew/Context/helpers';
import { initialState, reducer } from '#app/CaseNew/Context/state';
import useNewCaseContent from '#app/CaseNew/Context/useNewCaseContent';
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
  const handleUploadImage = () => {
    showModal({
      title: modals.uploadMedicalImage,
      message: modals.chooseImageSource,
      icon: 'camera-outline',
      buttons: [
        {
          text: content('common.takePhoto'),
          onPress: () => showImageTypeSelector('camera'),
          primary: true,
        },
        {
          text: content('common.chooseFromLibrary'),
          onPress: () => showImageTypeSelector('library'),
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const showImageTypeSelector = (_source: 'camera' | 'library') => {
    showModal({
      title: modals.selectImageType,
      message: modals.selectImageTypeMessage,
      icon: 'document-outline',
      buttons: [
        {
          text: modals.xray,
          onPress: () => addMockImage('xray', modals.xray),
        },
        { text: modals.mri, onPress: () => addMockImage('mri', modals.mri) },
        {
          text: modals.ctScan,
          onPress: () => addMockImage('ct', modals.ctScan),
        },
        {
          text: modals.ultrasound,
          onPress: () => addMockImage('ultrasound', modals.ultrasound),
        },
        { text: modals.ecg, onPress: () => addMockImage('ecg', modals.ecg) },
        {
          text: modals.photo,
          onPress: () => addMockImage('photo', modals.photo),
        },
        {
          text: modals.pathology,
          onPress: () => addMockImage('pathology', modals.pathology),
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const addMockImage = (type: UploadedImage['type'], label: string) => {
    const newImage: UploadedImage = {
      id: `img-${Date.now()}`,
      name: `${label}_${state.uploadedImages.length + 1}.jpg`,
      type,
    };
    dispatch({ type: 'addImage', value: newImage });
    setTimeout(() => {
      showModal({
        title: content('cases.new.imageUploaded'),
        message: content('cases.new.imageUploadedMessage'),
        icon: 'checkmark-circle',
        iconColor: colors.success,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
    }, 100);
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
    await new Promise((resolve) => setTimeout(resolve, 1500));

    showModal({
      title: content('cases.new.caseSubmitted'),
      message: content('cases.new.caseSubmittedMessage'),
      icon: 'checkmark-circle',
      iconColor: colors.success,
      buttons: [
        {
          text: content('common.ok'),
          onPress: () => router.back(),
          primary: true,
        },
      ],
    });

    dispatch({ type: 'setField', field: 'submitting', value: false });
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
