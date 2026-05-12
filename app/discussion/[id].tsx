import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import ReportModal from '@components/ReportModal';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { APIStatus, callAPI, useAPI } from '@api';
import { useModal } from '@src/context/ModalContext';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useDiscussionHeaderActions from '#app/DiscussionNew/useDiscussionHeaderActions';
import DiscussionDetailWide from '#app/DiscussionDetail/Wide';
import DiscussionDetailCompact from '#app/DiscussionDetail/Compact';
import ReplyItem from '#app/DiscussionDetail/ReplyItem';
import ReplyInput from '#app/DiscussionDetail/ReplyInput';
import type { ThreadedReply } from '#app/DiscussionDetail/types';
import type { APITypes } from '@api';

type URLParams = { id: string };

function DiscussionDetailScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const { showModal } = useModal();
  const { currentUser } = useDataBank();
  const {
    value: discussion,
    status: discussionStatus,
    refresh: refreshDiscussion,
  } = useAPI('discussions$getDiscussionById', { discussionId: id });
  const [newReply, setNewReply] = useState('');
  const [replyingTo, setReplyingTo] = useState<{
    id: number;
    name: string;
    excerpt: string;
  } | null>(null);
  const [reportTarget, setReportTarget] = useState<{
    targetType: APITypes.Reports.ReportTargetType;
    targetId: number;
    targetAuthorId?: number;
  } | null>(null);
  const [replyLikeState, setReplyLikeState] = useState<
    Record<number, { likes: number; liked: boolean }>
  >({});
  const [localLikeState, setLocalLikeState] = useState<{
    likes: number;
    liked: boolean;
  } | null>(null);
  const isLiked =
    localLikeState?.liked ??
    Boolean(discussion?.likedBy?.some((user) => user.id === currentUser?.id));
  const likesCount = localLikeState?.likes ?? discussion?.likes ?? 0;

  const threadedReplies = useMemo<ThreadedReply[]>(() => {
    if (!discussion) return [];
    const nodes = new Map<number, ThreadedReply>();
    const roots: ThreadedReply[] = [];
    discussion.replies.forEach((reply) =>
      nodes.set(reply.id, { ...reply, children: [] }),
    );
    discussion.replies.forEach((reply) => {
      const node = nodes.get(reply.id);
      if (!node) return;
      const parentId = reply.parent ?? null;
      if (parentId !== null && nodes.has(parentId)) {
        nodes.get(parentId)?.children.push(node);
        return;
      }
      roots.push(node);
    });
    return roots;
  }, [discussion]);

  const handleLike = async () => {
    if (!discussion) return;
    const result = await callAPI('discussions$likeDiscussion', {
      params: { discussionId: discussion.id.toString() },
      body: undefined,
    });
    if (result.status === APIStatus.success && result.value) {
      setLocalLikeState({
        likes: result.value.likes,
        liked: Boolean(result.value.liked),
      });
      return;
    }
    showModal({
      title: content('discussions.new.discussionFailedTitle'),
      message: content('discussions.new.discussionFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleReply = async () => {
    if (!newReply.trim()) return;
    const result = await callAPI('discussions$addReply', {
      params: { discussionId: id },
      body: {
        content: newReply,
        parentReplyId: replyingTo?.id,
        replyToAuthorName: replyingTo?.name,
        replyToExcerpt: replyingTo?.excerpt,
      },
    });
    if (result.status !== APIStatus.success || !result.value) {
      showModal({
        title: content('discussions.new.discussionFailedTitle'),
        message: content('discussions.new.discussionFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    setNewReply('');
    setReplyingTo(null);
    await refreshDiscussion();
  };

  const handleReplyToReply = (reply: APITypes.Discussions.DiscussionReply) =>
    setReplyingTo({
      id: reply.id,
      name: reply.author.name,
      excerpt: reply.content.replace(/\s+/g, ' ').trim(),
    });
  const handleReplyLike = async (
    reply: APITypes.Discussions.DiscussionReply,
  ) => {
    const result = await callAPI('discussions$likeReply', {
      params: { discussionId: id },
      body: { replyId: reply.id },
    });
    if (result.status !== APIStatus.success || !result.value) return;
    const likeResult = result.value;
    setReplyLikeState((prev) => ({
      ...prev,
      [reply.id]: { likes: likeResult.likes, liked: Boolean(likeResult.liked) },
    }));
  };
  const renderReply = (reply: ThreadedReply, depth = 0): React.ReactNode => {
    const local = replyLikeState[reply.id] ?? {
      likes: reply.likes,
      liked: false,
    };
    return (
      <View key={reply.id} style={[depth > 0 ? styles.replyThread : null]}>
        <ReplyItem
          reply={reply}
          isLiked={local.liked}
          likesCount={local.likes}
          onLike={() => {
            void handleReplyLike(reply);
          }}
          onReply={() => handleReplyToReply(reply)}
          onReport={() =>
            setReportTarget({
              targetType: 'discussion_reply',
              targetId: reply.id,
              targetAuthorId: reply.author.id,
            })
          }
          onReplyChanged={refreshDiscussion}
          discussionId={discussion?.id ?? Number(id)}
        />
        {reply.children.length > 0 ? (
          <View style={styles.replyChildren}>
            {reply.children.map((child) => renderReply(child, depth + 1))}
          </View>
        ) : null}
      </View>
    );
  };
  const headerActions = useDiscussionHeaderActions({
    discussion,
    id,
    setReportTarget,
  });
  const bodyProps = {
    discussion: discussion!,
    threadedReplies,
    likesCount,
    isLiked,
    newReply,
    replyingTo,
    setNewReply,
    renderReply,
    handleLike,
    handleReply,
    setReplyingTo,
    setReportTarget,
  };
  let discussionContent: React.ReactNode = null;
  if (discussion) {
    discussionContent = isWide ? (
      <DiscussionDetailWide {...bodyProps} />
    ) : (
      <DiscussionDetailCompact {...bodyProps} />
    );
  }

  if (discussionStatus === APIStatus.success && !discussion) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header
          title={content('discussions.notFound.title')}
          showBack
          onBack={() => router.back()}
        />
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colors.neutral[500]}
          />
          <Text style={[styles.errorText, { color: colors.text.secondary }]}>
            {content('discussions.notFound.message')}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title={content('discussions.title')}
        showBack
        onBack={() => router.back()}
        rightActions={headerActions}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isWide ? styles.scrollContentWide : null,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={discussionStatus}
          placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
          placeholderCount={6}
        >
          {discussionContent}
        </ApiStatusView>
      </ScrollView>
      {discussion && !isWide ? (
        <ReplyInput
          value={newReply}
          replyingToName={replyingTo?.name ?? null}
          onChangeText={setNewReply}
          onClearReplyingTo={() => setReplyingTo(null)}
          onSend={() => {
            void handleReply();
          }}
        />
      ) : null}
      <ReportModal
        visible={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        reportTarget={reportTarget}
        enableModerationActions={
          currentUser?.role === 'admin' || currentUser?.role === 'moderator'
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.primary },
  scrollView: { flex: 1 },
  scrollContent: { padding: Sizes.spacing.lg, paddingBottom: 100 },
  scrollContentWide: {
    padding: Sizes.spacing.xl,
    paddingBottom: Sizes.spacing.xxl,
  },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: {
    ...Typography.title.md,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.md,
  },
  replyThread: {
    marginLeft: Sizes.spacing.lg,
    paddingLeft: Sizes.spacing.md,
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(22, 163, 74, 0.7)',
  },
  replyChildren: { marginTop: Sizes.spacing.sm },
});

export default DiscussionDetailScreen;
