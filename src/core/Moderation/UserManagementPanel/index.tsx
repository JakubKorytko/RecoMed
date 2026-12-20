import React, { useState } from 'react';
import { APIStatus, callAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import UserManagementContent from './Content';
import type { APITypes } from '@api';
import type { RoleFeedback, UserManagementPanelProps } from './types';

function UserManagementPanel({
  canBan,
  canManageRoles,
  userSearchQuery,
  setUserSearchQuery,
  users,
  usersStatus,
  busyBanTargetId,
  setBusyBanTargetId,
  refreshUsers,
  refreshBanEvents,
  refreshRoleChanges,
  banUser,
  isWideLayout = false,
}: UserManagementPanelProps) {
  const { content } = useContent();
  const [roleBusyUserId, setRoleBusyUserId] = useState<number | null>(null);
  const [roleFeedback, setRoleFeedback] = useState<RoleFeedback>(null);

  const changeUserRole = async (
    userId: number,
    role: APITypes.User.UserRole,
  ) => {
    if (roleBusyUserId !== null) return;
    setRoleBusyUserId(userId);
    const result = await callAPI('user$changeUserRole', {
      params: { userId: userId.toString() },
      body: { role },
    });
    setRoleBusyUserId(null);
    if (result.status === APIStatus.success) {
      setRoleFeedback({
        kind: 'success',
        message: content('moderation.updatedUserRole', userId, role),
      });
      await refreshUsers();
      await refreshRoleChanges();
    } else {
      setRoleFeedback({
        kind: 'error',
        message: content('moderation.failedToUpdateUserRole', userId),
      });
    }
  };

  const unbanUser = async (userId: number) => {
    if (busyBanTargetId !== null) return;
    setBusyBanTargetId(userId);
    const result = await callAPI('user$unbanUser', {
      params: { userId: userId.toString() },
      body: undefined,
    });
    setBusyBanTargetId(null);
    if (result.status === APIStatus.success) {
      await refreshUsers();
      await refreshBanEvents();
    }
  };

  return (
    <UserManagementContent
      canBan={canBan}
      canManageRoles={canManageRoles}
      userSearchQuery={userSearchQuery}
      setUserSearchQuery={setUserSearchQuery}
      users={users}
      usersStatus={usersStatus}
      busyBanTargetId={busyBanTargetId}
      banUser={banUser}
      isWideLayout={isWideLayout}
      roleBusyUserId={roleBusyUserId}
      roleFeedback={roleFeedback}
      changeUserRole={changeUserRole}
      unbanUser={unbanUser}
    />
  );
}

export default UserManagementPanel;
