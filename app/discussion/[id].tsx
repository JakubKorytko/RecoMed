import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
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
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { URLParamsWithID } from '@src/types/misc';

function DiscussionDetailScreen() {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const { currentUser } = useDataBank();
  const {
    value: discussion,
    status: discussionStatus,
    refresh: refreshDiscussion,
  } = useAPI('discussions$getDiscussionById', { discussionId: id });
  const [reportTarget, setReportTarget] = React.useState<ReportTarget>(null);

  const discussionDetail = useDiscussionDetailData({
    discussion,
    currentUserId: currentUser?.id,
    id,
    refreshDiscussion,
    setReportTarget,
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
});

export default DiscussionDetailScreen;
