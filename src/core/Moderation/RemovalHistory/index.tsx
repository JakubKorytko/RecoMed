import React from 'react';
import { Text } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { formatDateAndTime } from '@src/utils/formatters';
import styles from './styles';
import type { RemovalHistoryProps } from '#app/Moderation/RemovalHistory/types';

function RemovalHistory({
  historyReports,
  historyStatus,
}: RemovalHistoryProps) {
  const { colors } = useTheme();
  const { content, contentGroup, locale } = useContent();
  const actionNames: Record<string, string> = contentGroup(
    'moderation.resolutionActionNames',
  );

  const canRenderHistory =
    historyStatus === APIStatus.success || historyStatus === APIStatus.loading;

  return (
    <>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('moderation.removalHistoryTitle')}
      </Text>
      <ApiStatusView
        status={canRenderHistory ? historyStatus : APIStatus.failed}
        placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
      >
        <ScrollView
          style={styles.sectionList}
          showsVerticalScrollIndicator
          nestedScrollEnabled
        >
          {historyReports.length === 0 ? (
            <Card>
              <Text
                style={[styles.emptyText, { color: colors.text.secondary }]}
              >
                {content('moderation.noResolvedReportsYet')}
              </Text>
            </Card>
          ) : (
            historyReports.map((report) => (
              <Card key={`history-${report.id}`} style={styles.card}>
                <Text
                  style={[styles.cardTitle, { color: colors.text.primary }]}
                >
                  {contentGroup('moderation.targetTypes')[report.targetType]} #
                  {report.targetId}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  {content(
                    'moderation.resolutionAction',
                    report.resolutionAction
                      ? actionNames[
                          report.targetType === 'profile' &&
                          report.resolutionAction === 'removed'
                            ? 'banned'
                            : report.resolutionAction
                        ]
                      : content('common.notAvailable'),
                  )}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  {content(
                    'moderation.resolutionReason',
                    report.resolutionReason || content('common.notAvailable'),
                  )}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  {content(
                    'moderation.resolutionCategory',
                    report.resolutionCategory || content('common.notAvailable'),
                  )}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  {content(
                    'moderation.reviewedAt',
                    formatDateAndTime(report.reviewedAt, 'date', locale),
                  )}
                </Text>
              </Card>
            ))
          )}
        </ScrollView>
      </ApiStatusView>
    </>
  );
}

export default RemovalHistory;
