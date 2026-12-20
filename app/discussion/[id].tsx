import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import ReportModal from '@components/ReportModal';
import { useAPI } from '@api';
import isMissingResource from '@src/utils/isMissingResource';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useDiscussionHeaderActions from '#app/DiscussionNew/useDiscussionHeaderActions';
import DiscussionDetailCompact from '#app/DiscussionDetail/Compact';
import DiscussionDetailWide from '#app/DiscussionDetail/Wide';
import DiscussionNotFound from '#app/DiscussionDetail/NotFound';
import useDiscussionDetailData from '#app/DiscussionDetail/useDiscussionDetailData';
import {
  MeasuredRepliesExpandProvider,
  useOptionalMeasuredRepliesExpandRegistry,
  discussionRepliesExpandKey,
} from '@src/context/MeasuredRepliesExpandRegistry';
import { appendDiscussionReply } from '#app/DiscussionDetail/reply.helpers';
import styles from '#app/DiscussionDetail/styles';
import useOnChange from '@src/hooks/useOnChange';
import type {
  DiscussionDetailScreenData,
  DiscussionDetailProps,
} from '#app/DiscussionDetail/types';
import type { ScrollViewRef } from '@components/ScrollView/types';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { APITypes } from '@api';
import type { URLParamsWithID } from '@src/types/misc';

function DiscussionDetailScreen() {
  return (
    <MeasuredRepliesExpandProvider>
      <DiscussionDetailScreenBody />
    </MeasuredRepliesExpandProvider>
  );
}

function DiscussionDetailScreenBody() {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const { currentUser } = useDataBank();
  const expandRegistry = useOptionalMeasuredRepliesExpandRegistry();
  const {
    value: discussion,
    status: discussionStatus,
    revalidate: revalidateDiscussion,
    refresh: refreshDiscussion,
  } = useAPI('discussions$getDiscussionById', { discussionId: id });
  const [patchedReplies, setPatchedReplies] = useState<
    APITypes.Discussions.DiscussionReply[] | null
  >(null);
  const [reportTarget, setReportTarget] = useState<ReportTarget>(null);
  const [scrollView, setScrollView] = useState<ScrollViewRef | null>(null);
  // eslint-disable-next-line no-restricted-syntax -- Latest scroll offset for scroll-into-view
  const scrollOffsetYRef = useRef(0);
  const [postScrollReplyId, setPostScrollReplyId] = useState<number | null>(
    null,
  );

  const displayDiscussion =
    discussion && patchedReplies
      ? { ...discussion, replies: patchedReplies }
      : discussion;

  useOnChange([discussion], () => setPatchedReplies(null), { skipMount: true });

  const clearPostScrollReply = () => setPostScrollReplyId(null);

  const handleReplyPosted = (
    reply: APITypes.Discussions.DiscussionReply,
    parentReplyId: number | null,
  ) => {
    if (discussion) {
      setPatchedReplies(appendDiscussionReply(discussion.replies, reply));
    }
    const parentId = reply.parent ?? parentReplyId;
    if (parentId !== null) {
      expandRegistry?.set(discussionRepliesExpandKey(id, parentId), true);
    }
    setPostScrollReplyId(reply.id);
  };

  useFocusEffect(
    // eslint-disable-next-line no-restricted-syntax -- useFocusEffect requires a stable callback reference
    useCallback(() => {
      void revalidateDiscussion();
      return () => {};
    }, [revalidateDiscussion]),
  );

  const discussionDetail = useDiscussionDetailData({
    discussion: displayDiscussion,
    id,
    revalidateDiscussion,
    onReplyPosted: handleReplyPosted,
    setReportTarget,
    onScrollToReplyInput: () => {
      queueMicrotask(() => {
        requestAnimationFrame(() => {
          scrollView?.scrollToEnd({ animated: true });
        });
      });
    },
  });

  const headerActions = useDiscussionHeaderActions({
    discussion,
    id,
    setReportTarget,
  });

  const onThreadScroll = (offsetY: number) => {
    scrollOffsetYRef.current = offsetY;
  };

  if (isMissingResource(discussionStatus, discussion)) {
    return <DiscussionNotFound />;
  }

  const bodyProps: DiscussionDetailProps | null =
    displayDiscussion && discussionDetail.bodyProps
      ? {
          ...discussionDetail.bodyProps,
          setThreadScrollView: setScrollView,
          onThreadScroll,
        }
      : null;

  const screenData: DiscussionDetailScreenData = {
    discussionStatus,
    onRetry: () => {
      void refreshDiscussion();
    },
    bodyProps,
    scrollView,
    setScrollView,
    getScrollOffset: () => scrollOffsetYRef.current,
    onScrollOffsetChange: (offsetY) => {
      scrollOffsetYRef.current = offsetY;
    },
    postScrollReplyId,
    clearPostScrollReply,
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('discussions.title')}
        showBack
        onBack={() => router.back()}
        rightActions={discussion ? headerActions : undefined}
      />

      {isWide ? (
        <DiscussionDetailWide {...screenData} />
      ) : (
        <DiscussionDetailCompact {...screenData} />
      )}

      <ReportModal
        visible={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        reportTarget={reportTarget}
        enableModerationActions={
          currentUser?.role === 'admin' || currentUser?.role === 'moderator'
        }
      />
    </View>
  );
}

export default DiscussionDetailScreen;
