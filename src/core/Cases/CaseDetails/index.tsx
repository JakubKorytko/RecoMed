import { Text } from 'react-native';
import React, { useState } from 'react';
import { useAppRouter } from '@navigation';
import changeCaseStatus from '#app/CaseDetail/changeCaseStatus';
import CaseStatusBadge from '#app/CaseDetail/CaseStatusBadge';
import CaseAuthorCard from '#app/CaseDetail/CaseAuthorCard';
import CasePatientInfo from '#app/CaseDetail/CasePatientInfo';
import CaseSymptoms from '#app/CaseDetail/CaseSymptoms';
import CaseDescription from '#app/CaseDetail/CaseDescription';
import CaseMedications from '#app/CaseDetail/CaseMedications';
import CaseDiagnosis from '#app/CaseDetail/CaseDiagnosis';
import CaseProposedTreatment from '#app/CaseDetail/CaseProposedTreatment';
import CaseImages from '#app/CaseDetail/CaseImages';
import CaseTags from '#app/CaseDetail/CaseTags';
import CaseEngagementBar from '#app/CaseDetail/CaseEngagementBar';
import CaseManagementPanels from '#app/CaseDetail/CaseManagementPanels';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI, APISessionCache, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import CaseComments from '#app/Cases/CaseComments';
import Reveal from '@components/Reveal';
import EditedMark from '@components/EditedMark';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import styles from './styles';
import type {
  CaseDetailsProps,
  LocalLikeState,
} from '#app/Cases/CaseDetails/types';
import type { APITypes } from '@api';

function CaseDetails({
  caseData,
  refreshCase,
  refreshRecommendations,
  recommendations,
  recommendationsStatus,
  setReportTarget,
  setSelectedImage,
  setReplyingTo,
  showManagementPanels = true,
  showCommentsSection = true,
}: CaseDetailsProps) {
  const { showModal } = useModal();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const {
    value: historyEvents,
    status: historyStatus,
    refresh: refreshHistory,
  } = useAPI('cases$getCaseHistory', {
    caseId: String(caseData.id),
  });
  const play = useCascadeOnce(`case-${caseData.id}`);
  const [localLikeState, setLocalLikeState] = useState<LocalLikeState>(null);

  const handleLike = async () => {
    const result = await callAPI('cases$likeCase', {
      params: {
        caseId: String(caseData.id),
      },
      body: undefined,
    });
    if (result.status === APIStatus.success && result.value) {
      setLocalLikeState({
        likes: result.value.likes,
        liked: Boolean(result.value.liked),
      });
    }
  };
  const isLiked = localLikeState?.liked ?? caseData.liked;
  const likesCount = localLikeState?.likes ?? caseData.likes;
  const commentCount = caseData.comments.reduce(
    (total, comment) =>
      total +
      1 +
      (comment.replies?.reduce(
        (replyTotal, reply) => replyTotal + 1 + (reply.replies?.length ?? 0),
        0,
      ) ?? 0),
    0,
  );

  const handleReply = (
    commentId: string,
    authorName: string,
    commentContent: string,
  ) => {
    setReplyingTo({ id: commentId, name: authorName, content: commentContent });
  };

  const handleImagePress = (image: APITypes.Cases.CaseImage) => {
    setSelectedImage(image);
  };

  const handleApproveRecommendation = async (recommendationId: number) => {
    const result = await callAPI('cases$approveRecommendation', {
      params: { caseId: String(caseData.id) },
      body: { recommendationId, seenEditedAt: caseData.editedAt },
    });
    if (result.status === APIStatus.success) {
      APISessionCache.invalidateCaseData(String(caseData.id));
      await refreshRecommendations();
      return;
    }
    showModal({
      title: content('cases.recommendationApprovalFailed'),
      message: content('cases.recommendationApprovalFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleStateTransition = async (
    toState: APITypes.Cases.CaseStatus,
    secondOpinionAssigneeId?: number,
  ) => {
    const result = await changeCaseStatus(
      { id: String(caseData.id), editedAt: caseData.editedAt },
      toState,
      secondOpinionAssigneeId,
    );
    if (result.status === APIStatus.success) {
      APISessionCache.invalidateCaseData(String(caseData.id));
      await refreshCase();
      await refreshHistory();
      return;
    }
    showModal({
      title: content('cases.workflowUpdateFailed'),
      message: content('cases.workflowUpdateFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleOpenRecommendations = () => {
    router.push(`/case/recommendations/${caseData.id}`);
  };

  return (
    <>
      <Reveal index={0} play={play}>
        <CaseStatusBadge
          status={caseData.status}
          isUrgent={caseData.isUrgent}
        />
      </Reveal>

      <Reveal index={1} play={play}>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {caseData.title}
        </Text>
        {caseData.isEdited ? <EditedMark kind="case" id={caseData.id} /> : null}
      </Reveal>

      <Reveal index={2} play={play}>
        <CaseAuthorCard
          author={caseData.author}
          createdAt={caseData.createdAt}
        />
      </Reveal>

      <Reveal index={3} play={play}>
        <CasePatientInfo
          age={caseData.patientAge}
          gender={caseData.patientGender}
        />
      </Reveal>

      <Reveal index={4} play={play}>
        <CaseSymptoms symptoms={caseData.symptoms} />
      </Reveal>

      <Reveal index={5} play={play}>
        <CaseDescription description={caseData.description} />
      </Reveal>

      <CaseMedications medications={caseData.currentMedications} />

      {caseData.diagnosis && <CaseDiagnosis diagnosis={caseData.diagnosis} />}

      {caseData.proposedTreatment && (
        <CaseProposedTreatment treatment={caseData.proposedTreatment} />
      )}

      <CaseImages images={caseData.images} onImagePress={handleImagePress} />

      <CaseTags tags={caseData.tags} />
      {showManagementPanels ? (
        <CaseManagementPanels
          caseData={caseData}
          historyEvents={historyEvents}
          historyStatus={historyStatus}
          recommendations={recommendations}
          recommendationsStatus={recommendationsStatus}
          onApproveRecommendation={handleApproveRecommendation}
          onStateTransition={handleStateTransition}
          onOpenRecommendations={handleOpenRecommendations}
          onRetryRecommendations={() => {
            void refreshRecommendations();
          }}
          onRetryHistory={() => {
            void refreshHistory();
          }}
          onParticipantsChanged={async () => {
            await refreshCase();
            await refreshHistory();
          }}
        />
      ) : null}

      <CaseEngagementBar
        likes={likesCount}
        views={caseData.views}
        commentsCount={commentCount}
        isLiked={isLiked}
        onLike={() => {
          void handleLike();
        }}
      />

      {showCommentsSection ? (
        <>
          {/* Comments Section */}
          <CaseComments
            caseData={caseData}
            onReply={handleReply}
            onReport={(targetType, targetId, targetAuthorId) =>
              setReportTarget({
                targetType,
                targetId,
                targetAuthorId,
              })
            }
            onCommentsChanged={refreshCase}
          />
        </>
      ) : null}
    </>
  );
}

export default CaseDetails;
