import React from 'react';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import StickyKeyboardFooter from '@components/StickyKeyboardFooter';
import ApiStatusView from '@components/ApiStatusView';
import ReplyInput from '#app/DiscussionDetail/ReplyInput';
import DiscussionDetailCompactLayout from '#app/DiscussionDetail/CompactLayout';
import { DiscussionReplyScrollProvider } from '@src/context/DiscussionReplyScrollContext';
import styles from './styles';
import type { DiscussionDetailScreenData } from './types';

function DiscussionDetailCompact({
  discussionStatus,
  onRetry,
  bodyProps,
  scrollView,
  setScrollView,
  getScrollOffset,
  onScrollOffsetChange,
  postScrollReplyId,
  clearPostScrollReply,
}: DiscussionDetailScreenData) {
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
        <DiscussionReplyScrollProvider
          scrollView={scrollView}
          getScrollOffset={getScrollOffset}
          targetReplyId={postScrollReplyId}
          clearScrollTarget={clearPostScrollReply}
        >
          <ApiStatusView
            status={discussionStatus}
            onRetry={onRetry}
            placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
            placeholderCount={6}
          >
            {bodyProps ? (
              <DiscussionDetailCompactLayout {...bodyProps} />
            ) : null}
          </ApiStatusView>
        </DiscussionReplyScrollProvider>
      </KeyboardAwareScrollView>

      {bodyProps ? (
        <StickyKeyboardFooter>
          <ReplyInput
            value={bodyProps.newReply}
            replyingToName={bodyProps.replyingTo?.name ?? null}
            onChangeText={bodyProps.setNewReply}
            onClearReplyingTo={() => bodyProps.setReplyingTo(null)}
            onSend={() => {
              void bodyProps.handleReply();
            }}
          />
        </StickyKeyboardFooter>
      ) : null}
    </>
  );
}

export default DiscussionDetailCompact;
