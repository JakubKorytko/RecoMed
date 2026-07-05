import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { useAPI, APIStatus } from '@api';
import CaseTitleField from '#app/CaseNew/Fields/CaseTitleField';
import CurrentMedicationsField from '#app/CaseNew/Fields/CurrentMedicationsField';
import DescriptionField from '#app/CaseNew/Fields/DescriptionField';
import DiagnosisField from '#app/CaseNew/Fields/DiagnosisField';
import TreatmentField from '#app/CaseNew/Fields/TreatmentField';
import ComplianceSection from '#app/CaseNew/ComplianceSection';
import CaseNewLayout from '#app/CaseNew/Layout';
import ImageUploadSection from '#app/CaseNew/ImageUploadSection';
import PatientInfoSection from '#app/CaseNew/PatientInfoSection';
import SymptomsSection from '#app/CaseNew/SymptomsSection';
import TagsSection from '#app/CaseNew/TagsSection';
import UrgentBanner from '#app/CaseNew/UrgentBanner';
import { CaseNewProvider } from '#app/CaseNew/Context';
import type { APITypes } from '@api';
import type { URLParamsWithOptionalID } from '@src/types/misc';

function NewCaseScreen() {
  const params = useLocalSearchParams<URLParamsWithOptionalID>();
  const editId = params.id ?? null;

  // Use `weak: true` so the request is deferred when `caseId` is undefined.
  // This avoids making a request to `/api/cases//` when there's no id.
  const { value: existingCase, status } = useAPI('cases$getCaseById', {
    weak: true,
    caseId: editId ?? undefined,
  });

  // initialCase: null = create mode, undefined = edit mode (case pending load), object = edit mode with data
  let initialCaseForProvider:
    | APITypes.Cases.MedicalCaseDetail
    | null
    | undefined;
  if (!editId) {
    initialCaseForProvider = null;
  } else if (
    status === APIStatus.success &&
    existingCase &&
    String(existingCase.id) === editId
  ) {
    initialCaseForProvider = existingCase;
  } else {
    initialCaseForProvider = undefined;
  }

  return (
    <CaseNewProvider
      key={editId ? `edit-${editId}` : 'create'}
      initialCase={initialCaseForProvider}
    >
      <CaseNewLayout>
        <UrgentBanner />
        <CaseTitleField />
        <PatientInfoSection />
        <SymptomsSection />
        <DescriptionField />
        <CurrentMedicationsField />
        <DiagnosisField />
        <TreatmentField />
        <ComplianceSection />
        <ImageUploadSection />
        <TagsSection />
      </CaseNewLayout>
    </CaseNewProvider>
  );
}

export default NewCaseScreen;
