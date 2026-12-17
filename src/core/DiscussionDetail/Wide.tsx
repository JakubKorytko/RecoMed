import React from 'react';
import { View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import detailWideHostFill from '@components/DetailWideLayout/fillStyle';
import { DiscussionReplyScrollProvider } from '@src/context/DiscussionReplyScrollContext';
import DiscussionDetailWideLayout from '#app/DiscussionDetail/WideLayout';
import styles from './styles';
import type { DiscussionDetailScreenData } from './types';

function DiscussionDetailWide({
  discussionStatus,
  onRetry,
  bodyProps,
  scrollView,
  getScrollOffset,
  postScrollReplyId,
  clearPostScrollReply,
}: DiscussionDetailScreenData) {
  return (
    <View style={styles.wideBody}>
      <DiscussionReplyScrollProvider
        scrollView={scrollView}
        getScrollOffset={getScrollOffset}
        targetReplyId={postScrollReplyId}
        clearScrollTarget={clearPostScrollReply}
      >
        <ApiStatusView
          status={discussionStatus}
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
          {bodyProps ? <DiscussionDetailWideLayout {...bodyProps} /> : null}
        </ApiStatusView>
      </DiscussionReplyScrollProvider>
    </View>
  );
}

export default DiscussionDetailWide;
