import React from 'react';
import { View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import detailWideHostFill from '@components/DetailWideLayout/fillStyle';
import { CaseCommentScrollProvider } from '@src/context/CaseCommentScrollContext';
import CaseDetailWideLayout from '#app/CaseDetail/WideLayout';
import styles from './styles';
import type { CaseDetailScreenData } from './types';

function CaseDetailWide({
  caseStatus,
  onRetry,
  caseViewProps,
  scrollView,
  getScrollOffset,
  postScrollCommentId,
  clearPostScrollComment,
}: CaseDetailScreenData) {
  return (
    <View style={styles.wideBody}>
      <CaseCommentScrollProvider
        scrollView={scrollView}
        getScrollOffset={getScrollOffset}
        targetCommentId={postScrollCommentId}
        clearScrollTarget={clearPostScrollComment}
      >
        <ApiStatusView
          status={caseStatus}
          viewStyle={detailWideHostFill}
          onRetry={onRetry}
          placeholderContainerStyle={styles.wideStatus}
          placeholderListStyle={styles.widePlaceholderRow}
          placeholderCount={2}
          placeholderSpecificStyles={{
            0: styles.widePlaceholderMain,
            1: styles.widePlaceholderSide,
          }}
        >
          {caseViewProps ? <CaseDetailWideLayout {...caseViewProps} /> : null}
        </ApiStatusView>
      </CaseCommentScrollProvider>
    </View>
  );
}

export default CaseDetailWide;
