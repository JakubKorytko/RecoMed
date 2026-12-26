import React from 'react';
import EditedMark from '@components/EditedMark';
import { useDataBank } from '@src/context/DataBankContext';
import { isRecommendationManager } from '#app/CaseDetail/recommendationAccess';
import type { APITypes } from '@api';

function CaseEditedMark({
  caseData,
}: {
  caseData: APITypes.Cases.MedicalCaseDetail;
}) {
  const { currentUser } = useDataBank();
  if (!caseData.isEdited) return null;

  return (
    <EditedMark
      kind="case"
      id={caseData.id}
      canShowHistory={isRecommendationManager({
        role: currentUser?.role,
        currentUserId: currentUser?.id,
        caseData,
      })}
    />
  );
}

export default CaseEditedMark;
