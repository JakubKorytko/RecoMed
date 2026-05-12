import React from 'react';
import { View } from 'react-native';
import OpenReports from '#app/Moderation/OpenReports';
import UserManagementPanel from '#app/Moderation/UserManagementPanel';
import ModerationHistories from '#app/Moderation/ModerationHistories';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ModerationViewProps } from './types';

function ModerationWide({
  historyReports,
  historyStatus,
  refreshHistory,
  canBan,
  canManageRoles,
  canAccessRightColumn,
  banUser,
  busyBanTargetId,
  setBusyBanTargetId,
  userSearchQuery,
  setUserSearchQuery,
  users,
  usersStatus,
  refreshUsers,
  refreshBanEvents,
  banEvents,
  banEventsStatus,
  isWideLayout,
}: ModerationViewProps) {
  const { colors } = useTheme();

  return (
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
            isWideLayout={isWideLayout}
          />
        </View>
        {canAccessRightColumn ? (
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
              canManageRoles={canManageRoles}
              busyBanTargetId={busyBanTargetId}
              banUser={banUser}
              isWideLayout={isWideLayout}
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
          canManageRoles={canManageRoles}
          banEvents={banEvents}
          banEventsStatus={banEventsStatus}
          historyReports={historyReports}
          historyStatus={historyStatus}
          isWideLayout={isWideLayout}
        />
      </View>
    </View>
  );
}

export default ModerationWide;
