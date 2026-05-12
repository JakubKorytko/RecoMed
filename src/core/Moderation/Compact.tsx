import React from 'react';
import OpenReports from '#app/Moderation/OpenReports';
import UserManagementPanel from '#app/Moderation/UserManagementPanel';
import ModerationHistories from '#app/Moderation/ModerationHistories';
import type { ModerationViewProps } from './types';

function ModerationCompact({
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
}: ModerationViewProps) {
  return (
    <>
      <OpenReports
        refreshHistory={refreshHistory}
        canBan={canBan}
        banUser={banUser}
        busyBanTargetId={busyBanTargetId}
      />
      {canAccessRightColumn ? (
        <UserManagementPanel
          canBan={canBan}
          canManageRoles={canManageRoles}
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
      ) : null}
      <ModerationHistories
        canBan={canBan}
        canManageRoles={canManageRoles}
        banEvents={banEvents}
        banEventsStatus={banEventsStatus}
        historyReports={historyReports}
        historyStatus={historyStatus}
      />
    </>
  );
}

export default ModerationCompact;
