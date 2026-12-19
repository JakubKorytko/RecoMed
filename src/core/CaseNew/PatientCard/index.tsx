import React from 'react';
import PatientInfoSection from '#app/CaseNew/PatientInfoSection';
import SectionCard from '#app/CaseNew/SectionCard';
import SymptomsSection from '#app/CaseNew/SymptomsSection';
import { useCaseNew } from '#app/CaseNew/Context';

function PatientCard() {
  const { labels } = useCaseNew();

  return (
    <SectionCard index={2} title={labels.patientInfoTitle}>
      <PatientInfoSection />
      <SymptomsSection />
    </SectionCard>
  );
}

export default PatientCard;
