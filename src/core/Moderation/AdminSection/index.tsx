import React, { useState } from 'react';
import { ScrollView, Text, TextInput } from 'react-native';
import { APIStatus, callAPI, useAPI } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import Card from '@components/Card';
import ApiStatusView from '@components/ApiStatusView';
import AdminUserSearch from '#app/Moderation/AdminUserSearch';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { APITypes } from '@api';
import type { AdminSectionProps } from './types';

function AdminSection({
  setUserSearchQuery,
  userSearchQuery,
  refreshUsers,
  users,
  usersStatus,
}: AdminSectionProps) {
  const [roleBusyUserId, setRoleBusyUserId] = useState<number | null>(null);
  const [roleFeedback, setRoleFeedback] = useState<string>('');
  const {
    value: roleChanges,
    status: roleChangesStatus,
    refresh: refreshRoleChanges,
  } = useAPI('user$getRoleChangeHistory', {
    placeholder: [],
  });
  const { colors } = useTheme();
  const { content } = useContent();

  const changeUserRole = async (
    userId: number,
    role: APITypes.User.UserRole,
  ) => {
    if (roleBusyUserId !== null) return;
    setRoleBusyUserId(userId);
    setRoleFeedback('');
    const result = await callAPI('user$changeUserRole', {
      params: { userId: userId.toString() },
      body: { role },
    });
    setRoleBusyUserId(null);
    if (result.status === APIStatus.success) {
      setRoleFeedback(content('moderation.updatedUserRole', userId, role));
      await refreshUsers();
      await refreshRoleChanges();
      return;
    }
    setRoleFeedback(content('moderation.failedToUpdateUserRole', userId));
  };

  return (
    <>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('moderation.adminRoleManagementTitle')}
      </Text>
      <Card style={styles.card}>
        <TextInput
          value={userSearchQuery}
          onChangeText={setUserSearchQuery}
          placeholder={content('moderation.searchUsersByNameSpecHospital')}
          placeholderTextColor={colors.text.tertiary}
          style={[
            styles.input,
            {
              color: colors.text.primary,
              borderColor: colors.border.default,
              backgroundColor: colors.background.secondary,
            },
          ]}
        />
        {roleFeedback ? (
          <Text style={[styles.cardMeta, { color: colors.text.secondary }]}>
            {roleFeedback}
          </Text>
        ) : null}
      </Card>

      <ApiStatusView
        status={userSearchQuery.trim() ? usersStatus : APIStatus.success}
        placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
      >
        <ScrollView
          style={styles.sectionList}
          showsVerticalScrollIndicator
          nestedScrollEnabled
        >
          <AdminUserSearch
            userSearchQuery={userSearchQuery}
            users={users}
            changeUserRole={changeUserRole}
            roleBusyUserId={roleBusyUserId}
          />
        </ScrollView>
      </ApiStatusView>

      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('moderation.roleChangeHistoryTitle')}
      </Text>
      <ApiStatusView
        status={roleChangesStatus}
        placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
      >
        <ScrollView
          style={styles.sectionList}
          showsVerticalScrollIndicator
          nestedScrollEnabled
        >
          {roleChanges.length === 0 ? (
            <Card>
              <Text
                style={[styles.emptyText, { color: colors.text.secondary }]}
              >
                {content('moderation.noRoleChanges')}
              </Text>
            </Card>
          ) : (
            roleChanges.map((event) => (
              <Card key={`role-event-${event.id}`} style={styles.card}>
                <Text
                  style={[styles.cardTitle, { color: colors.text.primary }]}
                >
                  {event.targetUser?.name || event.targetUsername} (
                  {event.targetUser?.id ?? 'n/a'})
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  {event.fromRole}
                  {' -> '}
                  {event.toRole}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  {content(
                    'moderation.changedBy',
                    event.actor?.name || event.actorUsername,
                  )}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  {content('moderation.at', event.changedAt)}
                </Text>
              </Card>
            ))
          )}
        </ScrollView>
      </ApiStatusView>
    </>
  );
}

export default AdminSection;
