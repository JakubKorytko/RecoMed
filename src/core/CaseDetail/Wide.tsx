import React from 'react';
import { View } from 'react-native';
import CaseComments from '#app/Cases/CaseComments';
import CaseDetails from '#app/Cases/CaseDetails';
import CaseManagementPanels from '#app/CaseDetail/CaseManagementPanels';
import CommentInput from '#app/Cases/CaseComments/CommentInput';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { CaseDetailViewProps } from './types';

function CaseDetailWide({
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
  refreshRecommendations,
  onApproveRecommendation,
  onStateTransition,
  onOpenRecommendations,
  onCommentPosted,
}: CaseDetailViewProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.wideLayout}>
      <View style={styles.primaryColumn}>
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

        <View
          style={[
            styles.panelSurface,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        >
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
            onCommentsChanged={refreshCase}
          />

          <CommentInput
            replyingTo={replyingTo}
            clearReplyingTo={() => setReplyingTo(null)}
            onCommentPosted={onCommentPosted ?? refreshCase}
          />
        </View>
      </View>

      <View
        style={[
          styles.secondaryColumn,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <CaseManagementPanels
          caseData={caseData}
          historyEvents={historyEvents}
          historyStatus={historyStatus}
          recommendations={recommendations}
          recommendationsStatus={recommendationsStatus}
          onApproveRecommendation={onApproveRecommendation}
          onStateTransition={onStateTransition}
          onOpenRecommendations={onOpenRecommendations}
        />
      </View>
    </View>
  );
}

export default CaseDetailWide;
