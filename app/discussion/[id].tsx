import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Share,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import Card from '@components/Card';
import DiscussionHeader from '#app/DiscussionDetail/DiscussionHeader';
import DiscussionAuthorCard from '#app/DiscussionDetail/DiscussionAuthorCard';
import CaseTags from '#app/CaseDetail/CaseTags';
import CaseEngagementBar from '#app/CaseDetail/CaseEngagementBar';
import DiscussionParticipants from '#app/DiscussionDetail/DiscussionParticipants';
import ReplyItem from '#app/DiscussionDetail/ReplyItem';
import ReplyInput from '#app/DiscussionDetail/ReplyInput';
import ReportModal from '@components/ReportModal';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { APIStatus, callAPI, useAPI } from '@api';
import { useModal } from '@src/context/ModalContext';
import { useDataBank } from '@src/context/DataBankContext';
import type { APITypes } from '@api';

type URLParams = {
  id: string;
};

function DiscussionDetailScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();
  const { currentUser } = useDataBank();
  const {
    value: discussion,
    status: discussionStatus,
    refresh: refreshDiscussion,
  } = useAPI('discussions$getDiscussionById', {
    discussionId: id,
  });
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
      params: {
        discussionId: id,
      },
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
  const handleReplyToReply = (reply: APITypes.Discussions.DiscussionReply) => {
    setReplyingTo({
      id: reply.id,
      name: reply.author.name,
      excerpt: reply.content.replace(/\s+/g, ' ').trim(),
    });
  };
  const handleReplyLike = async (
    reply: APITypes.Discussions.DiscussionReply,
  ) => {
    const result = await callAPI('discussions$likeReply', {
      params: { discussionId: id },
      body: { replyId: reply.id },
    });
    if (result.status !== APIStatus.success || !result.value) {
      return;
    }
    const likeResult = result.value;
    setReplyLikeState((prev) => ({
      ...prev,
      [reply.id]: {
        likes: likeResult.likes,
        liked: Boolean(likeResult.liked),
      },
    }));
  };
  const handleBookmark = () => {
    showModal({
      title: content('common.comingSoonTitle'),
      message: content('common.comingSoonMessage'),
      icon: 'bookmark-outline',
      iconColor: colors.primary[500],
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleShare = async () => {
    if (!discussion) return;
    try {
      await Share.share({
        title: discussion.title,
        message: `${discussion.title}\n\n${discussion.content}`,
      });
    } catch (_) {
      showModal({
        title: content('discussions.new.discussionFailedTitle'),
        message: content('discussions.new.discussionFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
    }
  };

  const handleSubmitReport = async (
    reason: string,
    details: string,
    options?: {
      removeAndResolve?: boolean;
      banDuration?: '1w' | '2w' | '1m' | '3m' | 'permanent';
    },
  ) => {
    if (!reportTarget) return;
    const createResult = await callAPI('reports$createReport', {
      body: {
        targetType: reportTarget.targetType,
        targetId: reportTarget.targetId,
        reason,
        details,
      },
    });
    if (
      createResult.status === APIStatus.success &&
      createResult.value &&
      options?.removeAndResolve
    ) {
      await callAPI('reports$resolveReport', {
        params: { reportId: createResult.value.id.toString() },
        body: {
          action: 'removed',
          reason: details || reason,
          category: 'moderation',
        },
      });
      if (options.banDuration && reportTarget.targetAuthorId) {
        await callAPI('user$banUser', {
          params: { userId: reportTarget.targetAuthorId.toString() },
          body: {
            duration: options.banDuration,
            reason: details || reason,
            category: 'moderation',
          },
        });
      }
    }
    if (createResult.status === APIStatus.success) {
      showModal({
        title: content('common.reportSubmitted'),
        message: content('common.reportSubmittedMessage'),
        icon: 'checkmark-circle-outline',
        iconColor: colors.success,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    showModal({
      title: content('common.reportFailedTitle'),
      message: content('common.reportFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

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
        rightActions={[
          { icon: 'bookmark-outline', onPress: handleBookmark },
          {
            icon: 'share-outline',
            onPress: () => {
              void handleShare();
            },
          },
          {
            icon: 'flag-outline',
            onPress: () =>
              setReportTarget({
                targetType: 'discussion',
                targetId: Number(id),
                targetAuthorId: discussion?.author.id,
              }),
          },
        ]}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={discussionStatus}
          placeholderItemStyle={{ minHeight: 360, borderRadius: 18 }}
        >
          {discussion ? (
            <>
              <DiscussionHeader
                category={discussion.category}
                isPinned={discussion.isPinned}
                onReport={() =>
                  setReportTarget({
                    targetType: 'discussion',
                    targetId: discussion.id,
                    targetAuthorId: discussion.author.id,
                  })
                }
              />

              <Text style={[styles.title, { color: colors.text.primary }]}>
                {discussion.title}
              </Text>

              <DiscussionAuthorCard
                author={discussion.author}
                createdAt={discussion.createdAt}
              />

              <Card style={styles.contentCard}>
                <Text
                  style={[styles.contentText, { color: colors.text.secondary }]}
                >
                  {discussion.content}
                </Text>
              </Card>

              <CaseTags tags={discussion.tags} />

              <CaseEngagementBar
                likes={likesCount}
                views={discussion.views}
                commentsCount={discussion.replies.length}
                isLiked={isLiked}
                onLike={() => {
                  void handleLike();
                }}
              />

              <DiscussionParticipants participants={discussion.participants} />

              <View style={styles.repliesSection}>
                <Text
                  style={[styles.sectionTitle, { color: colors.text.primary }]}
                >
                  {content('discussions.replies', discussion.replies.length)}
                </Text>
                {discussion.replies.map((reply) => {
                  const local = replyLikeState[reply.id];
                  const isReplyLiked =
                    local?.liked ??
                    Boolean(
                      reply.likedBy?.some(
                        (user) => user.id === currentUser?.id,
                      ),
                    );
                  const likesCount = local?.likes ?? reply.likes;
                  return (
                    <ReplyItem
                      key={reply.id}
                      reply={reply}
                      isLiked={isReplyLiked}
                      likesCount={likesCount}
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
                    />
                  );
                })}
              </View>
            </>
          ) : null}
        </ApiStatusView>
      </ScrollView>

      {discussion ? (
        <ReplyInput
          value={newReply}
          replyingToName={replyingTo?.name ?? null}
          onChangeText={setNewReply}
          onClearReplyingTo={() => {
            setReplyingTo(null);
          }}
          onSend={() => {
            void handleReply();
          }}
        />
      ) : null}
      <ReportModal
        visible={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        onSubmit={handleSubmitReport}
        enableModerationActions={
          currentUser?.role === 'admin' || currentUser?.role === 'moderator'
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: 100,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...Typography.title.md,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.md,
  },
  title: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.lg,
  },
  contentCard: {
    marginBottom: Sizes.spacing.md,
  },
  contentText: {
    ...Typography.body.lg,
    color: Colors.text.secondary,
    lineHeight: 26,
  },
  repliesSection: {
    marginTop: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.md,
  },
});

export default DiscussionDetailScreen;
