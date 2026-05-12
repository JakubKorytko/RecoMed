import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '@components/Header';
import { APIStatus, callAPI, useAPI } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import {
  canAccessModerationPanel,
  canBanUsers,
  canManageRoles,
} from '@src/utils/moderationAccess';
import { useContent } from '@src/context/ContentContext';
import ModerationWide from '#app/Moderation/Wide';
import ModerationCompact from '#app/Moderation/Compact';
import type { BanDuration } from '#app/Moderation/shared.types';

function ModerationScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { currentUser } = useDataBank();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const {
    value: historyReports,
    status: historyStatus,
    refresh: refreshHistory,
  } = useAPI('reports$getReviewerHistory', { placeholder: [] });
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
  } = useAPI('user$getBanHistory', { placeholder: [] });

  const isReviewer = canAccessModerationPanel(currentUser?.role);
  const isAdmin = canManageRoles(currentUser?.role);
  const canBan = canBanUsers(currentUser?.role);
  const showRightColumn = canBan || isAdmin;

  const users = useMemo(
    () => foundUsers.filter((user) => user.id !== currentUser?.id),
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
          contentContainerStyle={[
            styles.scrollContent,
            isWide ? styles.scrollContentWide : null,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {isWide ? (
            <ModerationWide
              historyReports={historyReports}
              historyStatus={historyStatus}
              refreshHistory={refreshHistory}
              canBan={canBan}
              canManageRoles={isAdmin}
              canAccessRightColumn={showRightColumn}
              banUser={banUser}
              busyBanTargetId={busyBanTargetId}
              setBusyBanTargetId={setBusyBanTargetId}
              userSearchQuery={userSearchQuery}
              setUserSearchQuery={setUserSearchQuery}
              users={users}
              usersStatus={usersStatus}
              refreshUsers={refreshUsers}
              refreshBanEvents={refreshBanEvents}
              banEvents={banEvents}
              banEventsStatus={banEventsStatus}
              isWideLayout={isWide}
            />
          ) : (
            <ModerationCompact
              historyReports={historyReports}
              historyStatus={historyStatus}
              refreshHistory={refreshHistory}
              canBan={canBan}
              canManageRoles={isAdmin}
              canAccessRightColumn={showRightColumn}
              banUser={banUser}
              busyBanTargetId={busyBanTargetId}
              setBusyBanTargetId={setBusyBanTargetId}
              userSearchQuery={userSearchQuery}
              setUserSearchQuery={setUserSearchQuery}
              users={users}
              usersStatus={usersStatus}
              refreshUsers={refreshUsers}
              refreshBanEvents={refreshBanEvents}
              banEvents={banEvents}
              banEventsStatus={banEventsStatus}
              isWideLayout={isWide}
            />
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.primary },
  scrollView: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32, gap: 12 },
  scrollContentWide: { paddingHorizontal: 32, paddingTop: 24 },
  unauthorizedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  unauthorizedText: { textAlign: 'center' },
});

export default ModerationScreen;
