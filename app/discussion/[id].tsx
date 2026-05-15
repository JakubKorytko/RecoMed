import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import StickyKeyboardFooter from '@components/StickyKeyboardFooter';
import { useAppRouter } from '@navigation';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import ReportModal from '@components/ReportModal';
import { APIStatus, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useDiscussionHeaderActions from '#app/DiscussionNew/useDiscussionHeaderActions';
import DiscussionDetailCompact from '#app/DiscussionDetail/Compact';
import DiscussionDetailWide from '#app/DiscussionDetail/Wide';
import useDiscussionDetailData from '#app/DiscussionDetail/useDiscussionDetailData';
import ReplyInput from '#app/DiscussionDetail/ReplyInput';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { URLParamsWithID } from '@src/types/misc';

function DiscussionDetailScreen() {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const { currentUser } = useDataBank();
  const {
    value: discussion,
    status: discussionStatus,
    refresh: refreshDiscussion,
  } = useAPI('discussions$getDiscussionById', { discussionId: id });
  const [reportTarget, setReportTarget] = useState<ReportTarget>(null);
  const [scrollView, setScrollView] = useState<ScrollView | null>(null);

  const discussionDetail = useDiscussionDetailData({
    discussion,
    currentUserId: currentUser?.id,
    id,
    refreshDiscussion,
    setReportTarget,
    onScrollToReplyInput: () => {
      queueMicrotask(() => {
        requestAnimationFrame(() => {
          scrollView?.scrollToEnd({ animated: true });
        });
      });
    },
    onAfterReplyPosted: () => {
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

  let discussionContent: React.ReactNode = null;
  if (discussion && discussionDetail.bodyProps) {
    if (isWide) {
      discussionContent = (
        <DiscussionDetailWide {...discussionDetail.bodyProps} />
      );
    } else {
      discussionContent = (
        <DiscussionDetailCompact {...discussionDetail.bodyProps} />
      );
    }
  }

  const discussionComposer = discussionDetail.bodyProps;

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('discussions.title')}
        showBack
        onBack={() => router.back()}
        rightActions={headerActions}
      />
      <ScrollView
        ref={setScrollView}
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
      {discussion && discussionComposer && !isWide ? (
        <StickyKeyboardFooter>
          <ReplyInput
            value={discussionComposer.newReply}
            replyingToName={discussionComposer.replyingTo?.name ?? null}
            onChangeText={discussionComposer.setNewReply}
            onClearReplyingTo={() => discussionComposer.setReplyingTo(null)}
            onSend={() => {
              void discussionComposer.handleReply();
            }}
          />
        </StickyKeyboardFooter>
      ) : null}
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
});

export default DiscussionDetailScreen;
