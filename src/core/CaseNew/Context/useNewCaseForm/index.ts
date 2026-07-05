import { useReducer } from 'react';
import IMAGE_TYPE_ICONS from '#app/CaseNew/Context/helpers';
import { initialState, reducer } from '#app/CaseNew/Context/state';
import useNewCaseContent from './useNewCaseContent';
import useNewCasePersistence from './useNewCasePersistence';
import useNewCaseFormActions from './useNewCaseFormActions';
import type { APITypes } from '@api';
import type { UseNewCaseFormReturn } from './types';

function useNewCaseForm(
  initialCase?: APITypes.Cases.MedicalCaseDetail | null,
): UseNewCaseFormReturn {
  const { labels, genderLabels, symptomSuggestionList, tagSuggestionList } =
    useNewCaseContent(Boolean(initialCase && initialCase.id));
  const [state, dispatch] = useReducer(reducer, initialState);

  useNewCasePersistence({ initialCase, state, dispatch });
  const { actions } = useNewCaseFormActions({
    initialCase,
    state,
    dispatch,
  });

  const customSymptoms = state.symptoms.filter(
    (symptom) => !symptomSuggestionList.includes(symptom),
  );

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
