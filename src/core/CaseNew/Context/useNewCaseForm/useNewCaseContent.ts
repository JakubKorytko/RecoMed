import { useContent } from '@src/context/ContentContext';
import type {
  GenderLabels,
  NewCaseLabels,
} from '#app/CaseNew/Context/useNewCaseForm/types';

function useNewCaseContent(isEditMode = false) {
  const { content, contentGroup } = useContent();

  const symptomSuggestions = contentGroup('cases.new.symptomSuggestions');
  const tagSuggestions = contentGroup('cases.new.tagSuggestions');

  const symptomSuggestionList = Object.values(symptomSuggestions);
  const tagSuggestionList = Object.values(tagSuggestions);

  const genderLabels: GenderLabels = {
    male: content('cases.new.male'),
    female: content('cases.new.female'),
    other: content('cases.new.other'),
  };

  const labels: NewCaseLabels = {
    screenTitle: isEditMode
      ? content('cases.new.editTitle')
      : content('cases.new.title'),
    urgentTitle: content('cases.urgentLabel'),
    urgentMessage: content('cases.new.urgentPriorityMessage'),
    complianceTitle: content('cases.new.complianceTitle'),
    consentToShareLabel: content('cases.new.consentToShareLabel'),
    consentToShareMessage: content('cases.new.consentToShareMessage'),
    isDeidentifiedLabel: content('cases.new.isDeidentifiedLabel'),
    isDeidentifiedMessage: content('cases.new.isDeidentifiedMessage'),
    legalHoldLabel: content('cases.new.legalHoldLabel'),
    legalHoldMessage: content('cases.new.legalHoldMessage'),
    caseTitleLabel: content('cases.new.caseTitle'),
    caseTitlePlaceholder: content('cases.new.caseTitlePlaceholder'),
    patientInfoTitle: content('cases.patientInformation'),
    ageLabel: content('cases.age'),
    genderLabel: content('cases.gender'),
    optionalLabel: content('cases.new.optional'),
    clinicalDetailsTitle: content('cases.new.clinicalDetails'),
    symptomsTitle: content('cases.presentingSymptoms'),
    addCustomSymptomPlaceholder: content('cases.new.addCustomSymptom'),
    descriptionLabel: content('cases.new.description'),
    descriptionPlaceholder: content('cases.new.descriptionPlaceholder'),
    currentMedicationsLabel: content('cases.currentMedications'),
    currentMedicationsPlaceholder: content('cases.new.medicationsPlaceholder'),
    diagnosisLabel: content('cases.new.workingDiagnosis'),
    diagnosisPlaceholder: content('cases.new.diagnosisPlaceholder'),
    treatmentLabel: content('cases.proposedTreatment'),
    treatmentPlaceholder: content('cases.new.treatmentPlaceholder'),
    imagesTitle: content('cases.medicalImages', 0),
    uploadLabel: content('cases.new.tapToUploadImages'),
    uploadHint: content('cases.new.imageUploadHint'),
    tagsTitle: content('common.tags'),
    submitLabel: isEditMode
      ? content('cases.new.updateCase')
      : content('cases.new.submitCase'),
    submittingLabel: isEditMode
      ? content('cases.new.updatingCase')
      : content('common.submitting'),
  };

  return {
    labels,
    genderLabels,
    symptomSuggestionList,
    tagSuggestionList,
  };
}

export default useNewCaseContent;
