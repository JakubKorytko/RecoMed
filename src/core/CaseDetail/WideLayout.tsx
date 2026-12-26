import React from 'react';
import CaseComments from '#app/Cases/CaseComments';
import CaseDetails from '#app/Cases/CaseDetails';
import CaseManagementPanels from '#app/CaseDetail/CaseManagementPanels';
import CommentInput from '#app/Cases/CaseComments/CommentInput';
import DetailWideLayout from '@components/DetailWideLayout';
import { useTheme } from '@src/context/ThemeContext';
import type { CaseDetailViewProps } from './types';

function CaseDetailWideLayout({
  caseData,
  recommendations,
  recommendationsStatus,
  historyEvents,
  historyStatus,
  replyingTo,
  setReplyingTo,
  setSelectedImage,
  setReportTarget,
  refreshCase,
  revalidateCase,
  refreshRecommendations,
  refreshHistory,
  onApproveRecommendation,
  onStateTransition,
  onOpenRecommendations,
  onCommentPosted,
  setThreadScrollView = () => {},
  onThreadScroll,
}: CaseDetailViewProps) {
  const { colors } = useTheme();

  return (
    <DetailWideLayout
      setThreadScrollView={setThreadScrollView}
      onThreadScroll={onThreadScroll}
      threadBorderColor={colors.border.default}
      threadBackgroundColor={colors.background.secondary}
      composerBorderColor={colors.border.default}
      composerBackgroundColor={colors.background.secondary}
      details={
        <>
          <CaseDetails
            caseData={caseData}
            refreshCase={refreshCase}
            refreshRecommendations={refreshRecommendations}
            recommendations={recommendations}
            recommendationsStatus={recommendationsStatus}
            setReportTarget={setReportTarget}
            setSelectedImage={setSelectedImage}
            setReplyingTo={setReplyingTo}
            showManagementPanels={false}
            showCommentsSection={false}
          />
          <CaseManagementPanels
            caseData={caseData}
            historyEvents={historyEvents}
            historyStatus={historyStatus}
            recommendations={recommendations}
            recommendationsStatus={recommendationsStatus}
            onApproveRecommendation={onApproveRecommendation}
            onStateTransition={onStateTransition}
            onOpenRecommendations={onOpenRecommendations}
            onRetryRecommendations={() => {
              void refreshRecommendations();
            }}
            onRetryHistory={() => {
              void refreshHistory();
            }}
            onParticipantsChanged={async () => {
              await revalidateCase();
              await refreshHistory();
            }}
          />
        </>
      }
      thread={
        <CaseComments
          caseData={caseData}
          onReply={(commentId, authorName, commentContent) => {
            setReplyingTo({
              id: commentId,
              name: authorName,
              content: commentContent,
            });
          }}
          onReport={(targetType, targetId, targetAuthorId) => {
            setReportTarget({
              targetType,
              targetId,
              targetAuthorId,
            });
          }}
          onCommentsChanged={revalidateCase}
        />
      }
      composer={
        <CommentInput
          replyingTo={replyingTo}
          clearReplyingTo={() => setReplyingTo(null)}
          onCommentPosted={onCommentPosted}
        />
      }
    />
  );
}

export default CaseDetailWideLayout;
