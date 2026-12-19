import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { useAPI, APIStatus } from '@api';
import BasicsCard from '#app/CaseNew/BasicsCard';
import ClinicalCard from '#app/CaseNew/ClinicalCard';
import ImagesCard from '#app/CaseNew/ImagesCard';
import PatientCard from '#app/CaseNew/PatientCard';
import SharingCard from '#app/CaseNew/SharingCard';
import TagsCard from '#app/CaseNew/TagsCard';
import CaseNewLayout from '#app/CaseNew/Layout';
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
      <CaseNewLayout
        primary={
          <>
            <BasicsCard />
            <PatientCard />
            <SharingCard />
          </>
        }
        secondary={
          <>
            <ClinicalCard />
            <ImagesCard />
            <TagsCard />
          </>
        }
      />
    </CaseNewProvider>
  );
}

export default NewCaseScreen;
