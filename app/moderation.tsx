import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '@components/Header';
import { APIStatus, callAPI, useAPI } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';
import {
  canAccessModerationPanel,
  canBanUsers,
  canManageRoles,
} from '@src/utils/moderationAccess';
import RemovalHistory from '#app/Moderation/RemovalHistory';
import BanSection from '#app/Moderation/BanSection';
import AdminSection from '#app/Moderation/AdminSection';
import OpenReports from '#app/Moderation/OpenReports';
import { useContent } from '@src/context/ContentContext';
import type { BanDuration } from '#app/Moderation/shared.types';
import type { APITypes } from '@api';

function ModerationScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { currentUser } = useDataBank();
  const { content } = useContent();

  const {
    value: historyReports,
    status: historyStatus,
    refresh: refreshHistory,
  } = useAPI('reports$getReviewerHistory', {
    placeholder: [],
  });

  const [busyBanTargetId, setBusyBanTargetId] = useState<number | null>(null);
  const [userSearchQuery, setUserSearchQuery] = useState('');

  const {
    value: foundUsers,
    status: usersStatus,
    refresh: refreshUsers,
  } = useAPI('user$searchPhysicians', {
    weak: true,
    placeholder: [],
    query: userSearchQuery.trim() || undefined,
  });

  const {
    value: banEvents,
    status: banEventsStatus,
    refresh: refreshBanEvents,
  } = useAPI('user$getBanHistory', {
    placeholder: [],
  });

  const isReviewer = canAccessModerationPanel(currentUser?.role);
  const isAdmin = canManageRoles(currentUser?.role);
  const canBan = canBanUsers(currentUser?.role);

  const users = useMemo(
    () =>
      foundUsers.filter((user) => user.id !== currentUser?.id) as
        | APITypes.User.User[]
        | [],
    [foundUsers, currentUser?.id],
  );

  const banUser = async (
    userId: number,
    duration: BanDuration,
    options?: { reason?: string; category?: string },
  ) => {
    if (busyBanTargetId !== null) return;
    setBusyBanTargetId(userId);
    const result = await callAPI('user$banUser', {
      params: { userId: userId.toString() },
      body: {
        duration,
        reason: options?.reason ?? content('moderation.moderationAction'),
        category: options?.category ?? 'moderation',
      },
    });
    setBusyBanTargetId(null);
    if (result.status === APIStatus.success) {
      await refreshUsers();
      await refreshBanEvents();
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('moderation.moderationTitle')}
        showBack
        onBack={() => router.back()}
      />
      {!isReviewer ? (
        <View style={styles.unauthorizedContainer}>
          <Text
            style={[styles.unauthorizedText, { color: colors.text.secondary }]}
          >
            {content('moderation.youDoNotHaveReviewerAccess')}
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <OpenReports
            refreshHistory={refreshHistory}
            canBan={canBan}
            banUser={banUser}
            busyBanTargetId={busyBanTargetId}
          />

          <RemovalHistory
            historyReports={historyReports}
            historyStatus={historyStatus}
          />

          {canBan && (
            <BanSection
              busyBanTargetId={busyBanTargetId}
              setBusyBanTargetId={setBusyBanTargetId}
              setUserSearchQuery={setUserSearchQuery}
              userSearchQuery={userSearchQuery}
              refreshUsers={refreshUsers}
              refreshBanEvents={refreshBanEvents}
              users={users}
              banEvents={banEvents}
              banEventsStatus={banEventsStatus}
              usersStatus={usersStatus}
              banUser={banUser}
            />
          )}

          {isAdmin && (
            <AdminSection
              users={users}
              refreshUsers={refreshUsers}
              setUserSearchQuery={setUserSearchQuery}
              userSearchQuery={userSearchQuery}
              usersStatus={usersStatus}
            />
          )}
        </ScrollView>
      )}
    </View>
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
    paddingBottom: Sizes.spacing.xxxl,
    gap: Sizes.spacing.md,
  },
  unauthorizedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
  },
  unauthorizedText: {
    ...Typography.body.md,
    textAlign: 'center',
  },
});

export default ModerationScreen;
