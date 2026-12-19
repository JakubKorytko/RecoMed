import React from 'react';
import CurrentMedicationsField from '#app/CaseNew/Fields/CurrentMedicationsField';
import DiagnosisField from '#app/CaseNew/Fields/DiagnosisField';
import TreatmentField from '#app/CaseNew/Fields/TreatmentField';
import SectionCard from '#app/CaseNew/SectionCard';
import { useCaseNew } from '#app/CaseNew/Context';

function ClinicalCard() {
  const { labels } = useCaseNew();

  return (
    <SectionCard index={2} title={labels.clinicalDetailsTitle} optional>
      <CurrentMedicationsField />
      <DiagnosisField />
      <TreatmentField />
    </SectionCard>
  );
}

export default ClinicalCard;
