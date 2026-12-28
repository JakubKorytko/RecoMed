import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { APIStatus } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import Card from '@components/Card';
import FormField from '@components/FormField';
import formatDateAndTime from '@src/utils/formatDateAndTime';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import values from '@src/values';
import { useDataBank } from '@src/context/DataBankContext';
import { canBanTarget } from '@src/utils/moderationAccess';
import isInFuture from '@src/utils/isInFuture';
import styles from './styles';
import type { UserManagementContentProps } from './types';
import type { BanDuration } from '#app/Moderation/shared.types';

function UserManagementContent({
  canBan,
  canManageRoles,
  userSearchQuery,
  setUserSearchQuery,
  users,
  usersStatus,
  busyBanTargetId,
  banUser,
  isWideLayout = false,
  roleBusyUserId,
  roleFeedback,
  changeUserRole,
  unbanUser,
}: UserManagementContentProps) {
  const { colors } = useTheme();
  const { currentUser } = useDataBank();
  const { content, contentGroup, locale } = useContent();
  const roleNames: Record<string, string> = contentGroup(
    'moderation.roleNames',
  );
  const [banReasons, setBanReasons] = useState<Record<number, string>>({});
  const showSearchResults = userSearchQuery.trim().length > 0;
  const resultsStatus = showSearchResults ? usersStatus : APIStatus.success;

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
                  {content('moderation.currentRole')}: {roleNames[user.role]}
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
                      {values.roles.map((role) => (
                        <Button
                          key={`${user.id}-${role}`}
                          title={roleNames[role]}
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

                {canBan && canBanTarget(currentUser?.role, user.role) ? (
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
                        isInFuture(user.bannedUntil)
                          ? formatDateAndTime(user.bannedUntil, 'date', locale)
                          : null,
                      )}
                    </Text>
                    <FormField
                      label={content('moderation.banReasonLabel')}
                      value={banReasons[user.id] ?? ''}
                      onChangeText={(text) =>
                        setBanReasons((prev) => ({ ...prev, [user.id]: text }))
                      }
                      maxLength={500}
                    />
                    <View style={styles.buttonSubsection}>
                      {values.banDuration.map((duration: BanDuration) => (
                        <Button
                          key={`direct-ban-${user.id}-${duration}`}
                          title={content(
                            'moderation.banFor',
                            content('moderation.durationName', duration),
                          )}
                          size="sm"
                          variant="outline"
                          onPress={() => {
                            void banUser(user.id, duration, {
                              reason: (banReasons[user.id] ?? '').trim(),
                              category: 'moderation',
                            });
                          }}
                          disabled={
                            busyBanTargetId === user.id ||
                            (banReasons[user.id] ?? '').trim().length <
                              values.minReasonLength
                          }
                          loading={busyBanTargetId === user.id}
                          style={styles.smallButton}
                        />
                      ))}
                      <Button
                        title={content('moderation.unBan')}
                        size="sm"
                        variant="outline"
                        onPress={() => {
                          void unbanUser(user.id);
                        }}
                        disabled={
                          busyBanTargetId === user.id ||
                          !(
                            user.isBannedPermanently ||
                            isInFuture(user.bannedUntil)
                          )
                        }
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

export default UserManagementContent;
