import { ScrollView, Text, TextInput } from 'react-native';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import Card from '@components/Card';
import ApiStatusView from '@components/ApiStatusView';
import { APIStatus } from '@api';
import BanUserSearch from '#app/Moderation/BanUserSearch';
import styles from './styles';
import type { BanSectionProps } from './types';

function BanSection({
  setUserSearchQuery,
  userSearchQuery,
  banEvents,
  banEventsStatus,
  usersStatus,
  ...rest
}: BanSectionProps) {
  const { colors } = useTheme();

  return (
    <>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        User Ban Management
      </Text>
      <Card style={styles.card}>
        <TextInput
          value={userSearchQuery}
          onChangeText={setUserSearchQuery}
          placeholder="Search users to ban/unban"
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
          <BanUserSearch {...{ ...rest, userSearchQuery }} />
        </ScrollView>
      </ApiStatusView>

      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        Ban History
      </Text>
      <ApiStatusView
        status={banEventsStatus}
        placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
      >
        <ScrollView
          style={styles.sectionList}
          showsVerticalScrollIndicator
          nestedScrollEnabled
        >
          {(banEvents ?? []).length === 0 ? (
            <Card>
              <Text
                style={[styles.emptyText, { color: colors.text.secondary }]}
              >
                No ban actions recorded.
              </Text>
            </Card>
          ) : (
            (banEvents ?? []).map((event) => (
              <Card key={`ban-event-${event.id}`} style={styles.card}>
                <Text
                  style={[styles.cardTitle, { color: colors.text.primary }]}
                >
                  {event.action}:{' '}
                  {event.targetUser?.name || event.targetUsername}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  By: {event.actor?.name || event.actorUsername}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  Duration: {event.durationCode || 'n/a'}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  Until: {event.bannedUntil || 'n/a'}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  Reason: {event.reason || 'n/a'}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  At: {event.createdAt}
                </Text>
              </Card>
            ))
          )}
        </ScrollView>
      </ApiStatusView>
    </>
  );
}

export default BanSection;
