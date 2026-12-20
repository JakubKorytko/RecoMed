import { useEffect } from 'react';
import Storage from '@src/Storage';
import { JSONParse } from '@src/utils/parsers';
import { mapCaseImageToDraft } from './helpers';
import type { APITypes } from '@api';
import type { NewCaseState, UseNewCasePersistenceArgs } from './types';

// Upload blobs and submit focus are transient and stay out of the saved draft.
const getPersistableState = ({
  uploadedImages,
  submitFocus,
  ...persisted
}: NewCaseState) => persisted;

function useNewCasePersistence({
  initialCase,
  state,
  dispatch,
}: UseNewCasePersistenceArgs) {
  useEffect(() => {
    void (async () => {
      dispatch({ type: 'reset' });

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
          if (key === 'uploadedImages' || key === 'submitFocus') {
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
    })();

    if (initialCase) {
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
    }
  }, [dispatch, initialCase]);

  const persistKey = initialCase?.id ?? 'draft';

  useEffect(() => {
    void (async () => {
      if (persistKey !== 'draft') return;

      await Storage.setItem(
        Storage.keys.caseDraft,
        JSON.stringify({
          ...getPersistableState(state),
          submitting: false,
        }),
      );
    })();
  }, [state, persistKey]);
}

export default useNewCasePersistence;
