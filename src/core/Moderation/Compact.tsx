import React from 'react';
import OpenReports from '#app/Moderation/OpenReports';
import VerificationRequests from '#app/Moderation/VerificationRequests';
import UserManagementPanel from '#app/Moderation/UserManagementPanel';
import ModerationHistories from '#app/Moderation/ModerationHistories';
import type { ModerationViewProps } from './types';

function ModerationCompact({
  history,
  permissions,
  busyBan,
  users,
  banEvents,
  banUser,
}: ModerationViewProps) {
  return (
    <>
      <OpenReports
        refreshHistory={history.refresh}
        canBan={permissions.canBan}
        banUser={banUser}
        busyBanTargetId={busyBan.targetId}
      />
      <VerificationRequests />
      {permissions.canAccessRightColumn ? (
        <UserManagementPanel
          canBan={permissions.canBan}
          canManageRoles={permissions.canManageRoles}
          busyBanTargetId={busyBan.targetId}
          banUser={banUser}
          refreshBanEvents={banEvents.refresh}
          refreshUsers={users.refresh}
          setBusyBanTargetId={busyBan.setTargetId}
          setUserSearchQuery={users.setQuery}
          userSearchQuery={users.query}
          users={users.items}
          usersStatus={users.status}
        />
      ) : null}
      <ModerationHistories
        canBan={permissions.canBan}
        canManageRoles={permissions.canManageRoles}
        banEvents={banEvents.items}
        banEventsStatus={banEvents.status}
        historyReports={history.reports}
        historyStatus={history.status}
      />
    </>
  );
}

export default ModerationCompact;
