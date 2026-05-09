import { Text, View } from 'react-native';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import Card from '@components/Card';
import { APIStatus, callAPI } from '@api';
import Button from '@components/Button';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { BanUserSearchProps } from '#app/Moderation/BanUserSearch/types';

function BanUserSearch({
  userSearchQuery,
  users,
  busyBanTargetId,
  setBusyBanTargetId,
  refreshUsers,
  refreshBanEvents,
  banUser,
}: BanUserSearchProps) {
  const { colors } = useTheme();

  const { content } = useContent();

  if (!userSearchQuery.trim()) {
    return (
      <Card>
        <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
          {content('moderation.typeAQuery')}
        </Text>
      </Card>
    );
  }

  if (users.length === 0) {
    return (
      <Card>
        <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
          {content('moderation.noUsersFound')}
        </Text>
      </Card>
    );
  }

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

  return users.map((user) => (
    <Card key={`ban-user-${user.id}`} style={styles.card}>
      <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
        {user.name} (#{user.id})
      </Text>
      <Text style={[styles.cardMeta, { color: colors.text.secondary }]}>
        {content(
          'moderation.isBanned',
          !!user.isBannedPermanently,
          user.bannedUntil,
        )}
      </Text>
      <View style={styles.roleButtonsRow}>
        {(['1w', '2w', '1m', '3m', 'permanent'] as const).map((duration) => (
          <Button
            key={`direct-ban-${user.id}-${duration}`}
            title={content('moderation.banFor', duration)}
            size="sm"
            variant="outline"
            onPress={() => {
              void banUser(user.id, duration, {
                reason: content('moderation.moderationActionFromAPanel'),
                category: 'moderation',
              });
            }}
            disabled={busyBanTargetId === user.id}
            loading={busyBanTargetId === user.id}
          />
        ))}
        <Button
          title={content('moderation.unBan')}
          size="sm"
          variant="outline"
          onPress={() => {
            void unbanUser(user.id);
          }}
          disabled={busyBanTargetId === user.id}
        />
      </View>
    </Card>
  ));
}

export default BanUserSearch;
