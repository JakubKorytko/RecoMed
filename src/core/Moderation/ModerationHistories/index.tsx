import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useAPI } from '@api';
import Card from '@components/Card';
import ApiStatusView from '@components/ApiStatusView';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import RemovalHistory from '#app/Moderation/RemovalHistory';
import styles from './styles';
import type { APITypes, APIStatus } from '@api';

type ApiStatusValue = (typeof APIStatus)[keyof typeof APIStatus];

type ModerationHistoriesProps = {
  canBan: boolean;
  canManageRoles: boolean;
  banEvents: APITypes.User.UserBanEvent[];
  banEventsStatus: ApiStatusValue;
  historyReports: APITypes.Reports.ContentReport[];
  historyStatus: ApiStatusValue;
  isWideLayout?: boolean;
};

function ModerationHistories({
  canBan,
  canManageRoles,
  banEvents,
  banEventsStatus,
  historyReports,
  historyStatus,
  isWideLayout = false,
}: ModerationHistoriesProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { value: roleChanges, status: roleChangesStatus } = useAPI(
    'user$getRoleChangeHistory',
    {
      placeholder: [],
    },
  );

  return (
    <View style={isWideLayout ? styles.gridWide : styles.stackCompact}>
      <View style={isWideLayout ? styles.columnWide : styles.columnCompact}>
        <RemovalHistory
          historyReports={historyReports}
          historyStatus={historyStatus}
        />
      </View>

      {canBan ? (
        <View style={isWideLayout ? styles.columnWide : styles.columnCompact}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            {content('moderation.banHistoryTitle')}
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
              {banEvents.length === 0 ? (
                <Card>
                  <Text
                    style={[styles.emptyText, { color: colors.text.secondary }]}
                  >
                    {content('moderation.noBanActionsRecorded')}
                  </Text>
                </Card>
              ) : (
                banEvents.map((event) => (
                  <Card key={`ban-event-${event.id}`} style={styles.card}>
                    <Text
                      style={[styles.cardTitle, { color: colors.text.primary }]}
                    >
                      {event.action}:{' '}
                      {event.targetUser?.name || event.targetUsername}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content(
                        'moderation.bannedBy',
                        event.actor?.name || event.actorUsername,
                      )}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content(
                        'moderation.banDuration',
                        event.durationCode || 'n/a',
                      )}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content(
                        'moderation.bannedUntil',
                        event.bannedUntil || 'n/a',
                      )}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content('moderation.banReason', event.reason || 'n/a')}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content('moderation.bannedAt', event.createdAt)}
                    </Text>
                  </Card>
                ))
              )}
            </ScrollView>
          </ApiStatusView>
        </View>
      ) : null}

      {canManageRoles ? (
        <View style={isWideLayout ? styles.columnWide : styles.columnCompact}>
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
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {event.fromRole}
                      {' -> '}
                      {event.toRole}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content(
                        'moderation.changedBy',
                        event.actor?.name || event.actorUsername,
                      )}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content('moderation.at', event.changedAt)}
                    </Text>
                  </Card>
                ))
              )}
            </ScrollView>
          </ApiStatusView>
        </View>
      ) : null}
    </View>
  );
}

export default ModerationHistories;
