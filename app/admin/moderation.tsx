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
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import {
  canAccessModerationPanel,
  canBanUsers,
  canManageRoles,
} from '@src/utils/moderationAccess';
import OpenReports from '#app/Moderation/OpenReports';
import UserManagementPanel from '#app/Moderation/UserManagementPanel';
import ModerationHistories from '#app/Moderation/ModerationHistories';
import { useContent } from '@src/context/ContentContext';
import type { BanDuration } from '#app/Moderation/shared.types';
import type { APITypes } from '@api';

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
  const showRightColumn = canBan || isAdmin;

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
          contentContainerStyle={[
            styles.scrollContent,
            isWide ? styles.scrollContentWide : null,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {isWide ? (
            <View style={styles.widePage}>
              <View style={styles.wideShell}>
                <View
                  style={[
                    styles.column,
                    styles.columnPanel,
                    {
                      backgroundColor: colors.background.secondary,
                      borderColor: colors.border.default,
                    },
                  ]}
                >
                  <OpenReports
                    refreshHistory={refreshHistory}
                    canBan={canBan}
                    banUser={banUser}
                    busyBanTargetId={busyBanTargetId}
                    isWideLayout={isWide}
                  />
                </View>

                {showRightColumn ? (
                  <View
                    style={[
                      styles.column,
                      styles.columnPanel,
                      {
                        backgroundColor: colors.background.secondary,
                        borderColor: colors.border.default,
                      },
                    ]}
                  >
                    <UserManagementPanel
                      canBan={canBan}
                      canManageRoles={isAdmin}
                      busyBanTargetId={busyBanTargetId}
                      banUser={banUser}
                      isWideLayout={isWide}
                      refreshBanEvents={refreshBanEvents}
                      refreshUsers={refreshUsers}
                      setBusyBanTargetId={setBusyBanTargetId}
                      setUserSearchQuery={setUserSearchQuery}
                      userSearchQuery={userSearchQuery}
                      users={users}
                      usersStatus={usersStatus}
                    />
                  </View>
                ) : null}
              </View>

              <View
                style={[
                  styles.historiesSection,
                  styles.columnPanel,
                  {
                    backgroundColor: colors.background.secondary,
                    borderColor: colors.border.default,
                  },
                ]}
              >
                <ModerationHistories
                  canBan={canBan}
                  canManageRoles={isAdmin}
                  banEvents={banEvents}
                  banEventsStatus={banEventsStatus}
                  historyReports={historyReports}
                  historyStatus={historyStatus}
                  isWideLayout={isWide}
                />
              </View>
            </View>
          ) : (
            <>
              <OpenReports
                refreshHistory={refreshHistory}
                canBan={canBan}
                banUser={banUser}
                busyBanTargetId={busyBanTargetId}
              />

              {showRightColumn && (
                <UserManagementPanel
                  canBan={canBan}
                  canManageRoles={isAdmin}
                  busyBanTargetId={busyBanTargetId}
                  banUser={banUser}
                  refreshBanEvents={refreshBanEvents}
                  refreshUsers={refreshUsers}
                  setBusyBanTargetId={setBusyBanTargetId}
                  setUserSearchQuery={setUserSearchQuery}
                  userSearchQuery={userSearchQuery}
                  users={users}
                  usersStatus={usersStatus}
                />
              )}

              <ModerationHistories
                canBan={canBan}
                canManageRoles={isAdmin}
                banEvents={banEvents}
                banEventsStatus={banEventsStatus}
                historyReports={historyReports}
                historyStatus={historyStatus}
                isWideLayout={isWide}
              />
            </>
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
  scrollContentWide: {
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
  },
  widePage: {
    flex: 1,
    minHeight: 0,
  },
  wideShell: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Sizes.spacing.xl,
  },
  column: {
    flex: 1,
    minWidth: 0,
    gap: Sizes.spacing.xl,
  },
  columnFull: {
    flexGrow: 1,
  },
  columnPanel: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.xl,
    padding: Sizes.spacing.lg,
  },
  historiesSection: {
    marginTop: Sizes.spacing.xl,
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
