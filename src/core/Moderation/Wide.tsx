import React from 'react';
import { View } from 'react-native';
import OpenReports from '#app/Moderation/OpenReports';
import VerificationRequests from '#app/Moderation/VerificationRequests';
import UserManagementPanel from '#app/Moderation/UserManagementPanel';
import ModerationHistories from '#app/Moderation/ModerationHistories';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ModerationViewProps } from './types';

function ModerationWide({
  history,
  permissions,
  busyBan,
  users,
  banEvents,
  roleChanges,
  banUser,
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
          {permissions.canBan ? (
            <VerificationRequests isWideLayout={isWideLayout} />
          ) : null}
          <OpenReports
            refreshHistory={history.refresh}
            canBan={permissions.canBan}
            banUser={banUser}
            busyBanTargetId={busyBan.targetId}
            isWideLayout={isWideLayout}
          />
        </View>
        {permissions.canAccessRightColumn ? (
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
              canBan={permissions.canBan}
              canManageRoles={permissions.canManageRoles}
              busyBanTargetId={busyBan.targetId}
              banUser={banUser}
              isWideLayout={isWideLayout}
              refreshBanEvents={banEvents.refresh}
              refreshRoleChanges={roleChanges.refresh}
              refreshUsers={users.refresh}
              setBusyBanTargetId={busyBan.setTargetId}
              setUserSearchQuery={users.setQuery}
              userSearchQuery={users.query}
              users={users.items}
              usersStatus={users.status}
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
          canBan={permissions.canBan}
          canManageRoles={permissions.canManageRoles}
          banEvents={banEvents.items}
          banEventsStatus={banEvents.status}
          roleChanges={roleChanges.items}
          roleChangesStatus={roleChanges.status}
          historyReports={history.reports}
          historyStatus={history.status}
          isWideLayout={isWideLayout}
        />
      </View>
    </View>
  );
}

export default ModerationWide;
