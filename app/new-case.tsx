import React from 'react';
import CaseTitleField from '#app/CaseNew/Fields/CaseTitleField';
import CurrentMedicationsField from '#app/CaseNew/Fields/CurrentMedicationsField';
import DescriptionField from '#app/CaseNew/Fields/DescriptionField';
import DiagnosisField from '#app/CaseNew/Fields/DiagnosisField';
import TreatmentField from '#app/CaseNew/Fields/TreatmentField';
import CaseNewLayout from '#app/CaseNew/Layout';
import ImageUploadSection from '#app/CaseNew/ImageUploadSection';
import PatientInfoSection from '#app/CaseNew/PatientInfoSection';
import SubmitFooter from '#app/CaseNew/SubmitFooter';
import SymptomsSection from '#app/CaseNew/SymptomsSection';
import TagsSection from '#app/CaseNew/TagsSection';
import UrgentBanner from '#app/CaseNew/UrgentBanner';
import { CaseNewProvider } from '#app/CaseNew/Context';

function NewCaseScreen() {
  return (
    <CaseNewProvider>
      <CaseNewLayout>
        <UrgentBanner />
        <CaseTitleField />
        <PatientInfoSection />
        <SymptomsSection />
        <DescriptionField />
        <CurrentMedicationsField />
        <DiagnosisField />
        <TreatmentField />
        <ImageUploadSection />
        <TagsSection />
        <SubmitFooter />
      </CaseNewLayout>
    </CaseNewProvider>
  );
}

export default NewCaseScreen;
