import React from 'react';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import StickyKeyboardFooter from '@components/StickyKeyboardFooter';
import ApiStatusView from '@components/ApiStatusView';
import CommentInput from '#app/Cases/CaseComments/CommentInput';
import CaseDetails from '#app/Cases/CaseDetails';
import { CaseCommentScrollProvider } from '@src/context/CaseCommentScrollContext';
import styles from './styles';
import type { CaseDetailScreenData } from './types';

function CaseDetailCompact({
  caseStatus,
  onRetry,
  caseViewProps,
  scrollView,
  setScrollView,
  getScrollOffset,
  onScrollOffsetChange,
  postScrollCommentId,
  clearPostScrollComment,
}: CaseDetailScreenData) {
  return (
    <>
      <KeyboardAwareScrollView
        bottomOffset={96}
        ref={setScrollView}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        scrollEventThrottle={16}
        onScroll={(event) => {
          onScrollOffsetChange(event.nativeEvent.contentOffset.y);
        }}
      >
        <CaseCommentScrollProvider
          scrollView={scrollView}
          getScrollOffset={getScrollOffset}
          targetCommentId={postScrollCommentId}
          clearScrollTarget={clearPostScrollComment}
        >
          <ApiStatusView
            status={caseStatus}
            onRetry={onRetry}
            placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
            placeholderCount={12}
          >
            {caseViewProps ? (
              <CaseDetails
                caseData={caseViewProps.caseData}
                refreshCase={caseViewProps.revalidateCase}
                refreshRecommendations={caseViewProps.refreshRecommendations}
                recommendations={caseViewProps.recommendations}
                recommendationsStatus={caseViewProps.recommendationsStatus}
                setReportTarget={caseViewProps.setReportTarget}
                setSelectedImage={caseViewProps.setSelectedImage}
                setReplyingTo={caseViewProps.setReplyingTo}
                showManagementPanels
              />
            ) : null}
          </ApiStatusView>
        </CaseCommentScrollProvider>
      </KeyboardAwareScrollView>

      {caseViewProps ? (
        <StickyKeyboardFooter>
          <CommentInput
            replyingTo={caseViewProps.replyingTo}
            clearReplyingTo={() => caseViewProps.setReplyingTo(null)}
            onCommentPosted={caseViewProps.onCommentPosted}
          />
        </StickyKeyboardFooter>
      ) : null}
    </>
  );
}

export default CaseDetailCompact;
