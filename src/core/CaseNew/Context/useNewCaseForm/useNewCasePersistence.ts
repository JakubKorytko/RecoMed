import { useEffect } from 'react';
import Storage from '@src/Storage';
import { JSONParse } from '@src/utils/parsers';
import { mapCaseImageToDraft } from './helpers';
import type { APITypes } from '@api';
import type { NewCaseState, UseNewCasePersistenceArgs } from './types';

function useNewCasePersistence({
  initialCase,
  state,
  dispatch,
}: UseNewCasePersistenceArgs) {
  const loadDraft = async () => {
    dispatch({ type: 'reset' });

    // Only load a local draft when we're in create mode.
    if (initialCase !== null) return;

    const draft = await Storage.getItem(Storage.keys.caseDraft);
    if (!draft) return;

    try {
      const parsed = JSONParse<Partial<NewCaseState>>(draft);
      (Object.keys(parsed) as (keyof NewCaseState)[]).forEach((key) => {
        const value = parsed[key];
        if (value === undefined) return;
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
          // Attachment queues are session-only to avoid stale images
          // leaking into a future case after reload.
          return;
        }
        dispatch({
          type: 'setField',
          field: key,
          value: value as string | boolean,
        });
      });
    } catch {
      await Storage.removeItem(Storage.keys.caseDraft);
    }
  };

  const fillCase = () => {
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
        consentToShare: Boolean(initialCase.consentToShare),
        isDeidentified: Boolean(initialCase.isDeidentified),
        legalHold: Boolean(initialCase.legalHold),
        images: initialCase.images.map(mapCaseImageToDraft),
      },
    });
  };

  const persistDraft = async () => {
    if (initialCase !== null) return;

    const { uploadedImages: _uploadedImages, ...persistedState } = state;
    await Storage.setItem(
      Storage.keys.caseDraft,
      JSON.stringify({
        ...persistedState,
        submitting: false,
      }),
    );
  };

  useEffect(() => {
    void loadDraft();
    void fillCase();
  }, [initialCase?.id]);

  useEffect(() => void persistDraft(), [state, initialCase?.id]);
}

export default useNewCasePersistence;
