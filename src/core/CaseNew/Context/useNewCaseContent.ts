import { useContent } from '@src/context/ContentContext';
import type { APITypes } from '@api';
import type { NewCaseLabels } from '#app/CaseNew/Context/useNewCaseForm.types';

function useNewCaseContent() {
  const { content, contentGroup } = useContent();

  const modals = contentGroup('cases.new.modals');
  const symptomSuggestions = contentGroup('cases.new.symptomSuggestions');
  const tagSuggestions = contentGroup('cases.new.tagSuggestions');

  const symptomSuggestionList = Object.values(symptomSuggestions);
  const tagSuggestionList = Object.values(tagSuggestions);

  const genderLabels: Record<APITypes.Cases.PatientGender, string> = {
    male: content('cases.new.male'),
    female: content('cases.new.female'),
    other: content('cases.new.other'),
  };

  const labels: NewCaseLabels = {
    screenTitle: content('cases.new.title'),
    urgentTitle: content('cases.urgentLabel'),
    urgentMessage: content('cases.new.urgentPriorityMessage'),
    caseTitleLabel: content('cases.new.caseTitle'),
    caseTitlePlaceholder: content('cases.new.caseTitlePlaceholder'),
    patientInfoTitle: `${content('cases.patientInformation')} *`,
    agePlaceholder: content('cases.age'),
    symptomsTitle: `${content('cases.presentingSymptoms')} *`,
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
    submitLabel: content('cases.new.submitCase'),
    submittingLabel: content('common.submitting'),
  };

  return {
    labels,
    genderLabels,
    modals,
    symptomSuggestionList,
    tagSuggestionList,
    content,
  };
}

export default useNewCaseContent;
