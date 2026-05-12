import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { APIStatus, callAPI } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { BanDuration, BanUser } from '#app/Moderation/shared.types';
import type { APITypes } from '@api';

type ApiStatusValue = (typeof APIStatus)[keyof typeof APIStatus];

type UserManagementPanelProps = {
  canBan: boolean;
  canManageRoles: boolean;
  userSearchQuery: string;
  setUserSearchQuery: (value: string) => void;
  users: APITypes.User.User[];
  usersStatus: ApiStatusValue;
  busyBanTargetId: number | null;
  setBusyBanTargetId: (id: number | null) => void;
  refreshUsers: () => Promise<void>;
  refreshBanEvents: () => Promise<void>;
  banUser: BanUser;
  isWideLayout?: boolean;
};

const ROLE_OPTIONS = [
  'physician',
  'specialist',
  'resident',
  'admin',
  'moderator',
  'support_staff',
] as const;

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
  banUser,
  isWideLayout = false,
}: UserManagementPanelProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const [roleBusyUserId, setRoleBusyUserId] = useState<number | null>(null);
  const [roleFeedback, setRoleFeedback] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);

  const showSearchResults = userSearchQuery.trim().length > 0;
  const resultsStatus = showSearchResults ? usersStatus : APIStatus.success;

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
    <View style={styles.panel}>
      <Text style={[styles.panelTitle, { color: colors.text.primary }]}>
        {content('moderation.userManagementTitle')}
      </Text>

      <Card style={styles.searchCard}>
        <TextInput
          value={userSearchQuery}
          onChangeText={setUserSearchQuery}
          placeholder={content('moderation.searchUsersByNameSpecHospital')}
          placeholderTextColor={colors.text.tertiary}
          style={[
            styles.searchInput,
            {
              color: colors.text.primary,
              borderColor: colors.border.default,
              backgroundColor: colors.background.secondary,
            },
          ]}
        />
        {roleFeedback ? (
          <Text
            style={[
              styles.feedbackText,
              {
                color:
                  roleFeedback.kind === 'success'
                    ? colors.primary[500]
                    : colors.error,
              },
            ]}
          >
            {roleFeedback.message}
          </Text>
        ) : null}
      </Card>

      <ApiStatusView
        status={resultsStatus}
        placeholderItemStyle={{ minHeight: 160, borderRadius: 18 }}
      >
        <ScrollView
          style={[
            styles.sectionList,
            isWideLayout ? styles.sectionListWide : null,
          ]}
          showsVerticalScrollIndicator
          nestedScrollEnabled
        >
          {users.length === 0 ? (
            <Card>
              <Text
                style={[styles.emptyText, { color: colors.text.secondary }]}
              >
                {showSearchResults
                  ? content('moderation.noUsersFound')
                  : content('moderation.typeAQuery')}
              </Text>
            </Card>
          ) : (
            users.map((user) => (
              <Card key={`user-${user.id}`} style={styles.card}>
                <Text
                  style={[styles.cardTitle, { color: colors.text.primary }]}
                >
                  {user.name} (#{user.id})
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  {content('moderation.currentRole')}: {user.role}
                </Text>

                {canManageRoles ? (
                  <>
                    <Text
                      style={[
                        styles.sectionLabel,
                        { color: colors.text.primary },
                      ]}
                    >
                      {content('moderation.adminRoleManagementTitle')}
                    </Text>
                    <View style={styles.buttonSubsection}>
                      {ROLE_OPTIONS.map((role) => (
                        <Button
                          key={`${user.id}-${role}`}
                          title={role}
                          size="sm"
                          variant={user.role === role ? 'primary' : 'outline'}
                          onPress={() => {
                            void changeUserRole(user.id, role);
                          }}
                          disabled={
                            user.role === role || roleBusyUserId === user.id
                          }
                          loading={roleBusyUserId === user.id}
                          style={styles.smallButton}
                        />
                      ))}
                    </View>
                  </>
                ) : null}

                {canBan ? (
                  <>
                    <Text
                      style={[
                        styles.sectionLabel,
                        { color: colors.text.primary },
                      ]}
                    >
                      {content('moderation.userBanManagementTitle')}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content(
                        'moderation.isBanned',
                        !!user.isBannedPermanently,
                        user.bannedUntil,
                      )}
                    </Text>
                    <View style={styles.buttonSubsection}>
                      {(['1w', '2w', '1m', '3m', 'permanent'] as const).map(
                        (duration: BanDuration) => (
                          <Button
                            key={`direct-ban-${user.id}-${duration}`}
                            title={content('moderation.banFor', duration)}
                            size="sm"
                            variant="outline"
                            onPress={() => {
                              void banUser(user.id, duration, {
                                reason: content(
                                  'moderation.moderationActionFromAPanel',
                                ),
                                category: 'moderation',
                              });
                            }}
                            disabled={busyBanTargetId === user.id}
                            loading={busyBanTargetId === user.id}
                            style={styles.smallButton}
                          />
                        ),
                      )}
                      <Button
                        title={content('moderation.unBan')}
                        size="sm"
                        variant="outline"
                        onPress={() => {
                          void unbanUser(user.id);
                        }}
                        disabled={busyBanTargetId === user.id}
                        style={styles.smallButton}
                      />
                    </View>
                  </>
                ) : null}
              </Card>
            ))
          )}
        </ScrollView>
      </ApiStatusView>
    </View>
  );
}

export default UserManagementPanel;
