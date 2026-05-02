import React, { useMemo } from 'react';
import { ScrollView, Text } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Card from '@components/Card';
import styles from './styles';
import type { RemovalHistoryProps } from '#app/Moderation/RemovalHistory/types';

function RemovalHistory({
  historyReports,
  historyStatus,
}: RemovalHistoryProps) {
  const { colors } = useTheme();

  const canRenderHistory =
    historyStatus === APIStatus.success || historyStatus === APIStatus.loading;

  const history = useMemo(() => historyReports ?? [], [historyReports]);

  return (
    <>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        Removal History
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
          {history.length === 0 ? (
            <Card>
              <Text
                style={[styles.emptyText, { color: colors.text.secondary }]}
              >
                No resolved reports yet.
              </Text>
            </Card>
          ) : (
            history.map((report) => (
              <Card key={`history-${report.id}`} style={styles.card}>
                <Text
                  style={[styles.cardTitle, { color: colors.text.primary }]}
                >
                  {report.targetType} #{report.targetId}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  Action: {report.resolutionAction || 'n/a'}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  Reason: {report.resolutionReason || 'n/a'}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  Category: {report.resolutionCategory || 'n/a'}
                </Text>
                <Text
                  style={[styles.cardMeta, { color: colors.text.secondary }]}
                >
                  Reviewed at: {report.reviewedAt || 'n/a'}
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
