import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import EmptyState from '@components/EmptyState';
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
import useSpecialty from '@src/utils/useSpecialty';
import { useModal } from '@src/context/ModalContext';
import type { ModerationViewProps } from '#app/Moderation/types';
import type { BanDuration } from '#app/Moderation/shared.types';

function ModerationScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const { content } = useContent();
  const { specialtyQuery } = useSpecialty();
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
    query: specialtyQuery(userSearchQuery) || undefined,
  });
  const {
    value: banEvents,
    status: banEventsStatus,
    refresh: refreshBanEvents,
  } = useAPI('user$getBanHistory', { placeholder: [] });
  const {
    value: roleChanges,
    status: roleChangesStatus,
    refresh: refreshRoleChanges,
  } = useAPI('user$getRoleChangeHistory', { placeholder: [] });

  const isReviewer = canAccessModerationPanel(currentUser?.role);
  const isAdmin = canManageRoles(currentUser?.role);
  const canBan = canBanUsers(currentUser?.role);
  const showRightColumn = canBan || isAdmin;

  const users = foundUsers.filter((user) => user.id !== currentUser?.id);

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
    if (result.status !== APIStatus.success) {
      showModal({
        title: content('common.actionFailedTitle'),
        message: content('common.actionFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: Colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    await refreshUsers();
    await refreshBanEvents();
  };

  const moderationProps: ModerationViewProps = {
    history: {
      reports: historyReports,
      status: historyStatus,
      refresh: refreshHistory,
    },
    permissions: {
      canBan,
      canManageRoles: isAdmin,
      canAccessRightColumn: showRightColumn,
    },
    banUser,
    busyBan: { targetId: busyBanTargetId, setTargetId: setBusyBanTargetId },
    users: {
      query: userSearchQuery,
      setQuery: setUserSearchQuery,
      items: users,
      status: usersStatus,
      refresh: refreshUsers,
    },
    banEvents: {
      items: banEvents,
      status: banEventsStatus,
      refresh: refreshBanEvents,
    },
    roleChanges: {
      items: roleChanges,
      status: roleChangesStatus,
      refresh: refreshRoleChanges,
    },
    isWideLayout: isWide,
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
          <EmptyState
            icon="lock-closed-outline"
            title={content('moderation.reviewerAccessTitle')}
            description={content('moderation.youDoNotHaveReviewerAccess')}
          />
        </View>
      ) : (
        <KeyboardAwareScrollView
          style={styles.scrollView}
          bottomOffset={16}
          showsVerticalScrollIndicator
          contentContainerStyle={[
            styles.scrollContent,
            isWide ? styles.scrollContentWide : null,
          ]}
        >
          {isWide ? (
            <ModerationWide {...moderationProps} />
          ) : (
            <ModerationCompact {...moderationProps} />
          )}
        </KeyboardAwareScrollView>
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
});

export default ModerationScreen;
