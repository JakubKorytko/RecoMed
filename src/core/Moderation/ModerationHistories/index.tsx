import React from 'react';
import { Text, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import Card from '@components/Card';
import ApiStatusView from '@components/ApiStatusView';
import { useContent } from '@src/context/ContentContext';
import { formatDateAndTime } from '@src/utils/formatters';
import { useTheme } from '@src/context/ThemeContext';
import RemovalHistory from '#app/Moderation/RemovalHistory';
import styles from './styles';
import type { ModerationHistoriesProps } from './types';

function ModerationHistories({
  canBan,
  canManageRoles,
  banEvents,
  banEventsStatus,
  roleChanges,
  roleChangesStatus,
  historyReports,
  historyStatus,
  isWideLayout = false,
}: ModerationHistoriesProps) {
  const { colors } = useTheme();
  const { content, contentGroup, locale } = useContent();
  const roleNames: Record<string, string> = contentGroup(
    'moderation.roleNames',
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
                      {content('moderation.banActionName', event.action)}:{' '}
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
                        event.durationCode
                          ? content(
                              'moderation.durationName',
                              event.durationCode,
                            )
                          : content('common.notAvailable'),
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
                        formatDateAndTime(event.bannedUntil, 'date', locale),
                      )}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content(
                        'moderation.banReason',
                        event.reason || content('common.notAvailable'),
                      )}
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content(
                        'moderation.bannedAt',
                        formatDateAndTime(event.createdAt, 'date', locale),
                      )}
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
                      {event.targetUser?.id ?? content('common.notAvailable')})
                    </Text>
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {roleNames[event.fromRole]}
                      {' -> '}
                      {roleNames[event.toRole]}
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
                      {content(
                        'moderation.at',
                        formatDateAndTime(event.changedAt, 'date', locale),
                      )}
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
