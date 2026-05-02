import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI, useAPI } from '@api';
import Card from '@components/Card';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import styles from './styles';
import type { APITypes } from '@api';
import type { OpenReportsProps } from './types';

function OpenReports({
  refreshHistory,
  canBan,
  banUser,
  busyBanTargetId,
}: OpenReportsProps) {
  const {
    value: openReports,
    status: queueStatus,
    refresh: refreshQueue,
  } = useAPI('reports$getReviewerQueue', {
    placeholder: [],
  });

  const [reasonByReport, setReasonByReport] = useState<Record<number, string>>(
    {},
  );
  const [categoryByReport, setCategoryByReport] = useState<
    Record<number, string>
  >({});
  const [banDurationByReport, setBanDurationByReport] = useState<
    Record<number, '' | '1w' | '2w' | '1m' | '3m' | 'permanent'>
  >({});
  const [busyReportId, setBusyReportId] = useState<number | null>(null);
  const canRenderQueue =
    queueStatus === APIStatus.success || queueStatus === APIStatus.loading;
  const queue = useMemo(() => openReports ?? [], [openReports]);
  const { colors } = useTheme();

  const resolveReport = async (
    reportId: number,
    action: APITypes.Reports.ReportResolutionAction,
  ) => {
    const reason = (reasonByReport[reportId] ?? '').trim();
    const category = (categoryByReport[reportId] ?? '').trim();
    if (!reason || busyReportId !== null) return;
    setBusyReportId(reportId);
    const result = await callAPI('reports$resolveReport', {
      params: { reportId: reportId.toString() },
      body: {
        action,
        reason,
        category: category || undefined,
      },
    });
    setBusyReportId(null);
    if (result.status === APIStatus.success) {
      const banDuration = banDurationByReport[reportId];
      const targetAuthorId = queue.find(
        (item) => item.id === reportId,
      )?.targetAuthorId;
      if (canBan && banDuration && targetAuthorId && busyBanTargetId === null) {
        await banUser(targetAuthorId, banDuration, {
          reason,
          category: category || 'moderation',
        });
      }
      setReasonByReport((prev) => ({ ...prev, [reportId]: '' }));
      setCategoryByReport((prev) => ({ ...prev, [reportId]: '' }));
      setBanDurationByReport((prev) => ({ ...prev, [reportId]: '' }));
      await refreshQueue();
      await refreshHistory();
    }
  };

  return (
    <>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        Open Reports
      </Text>
      <ApiStatusView
        status={canRenderQueue ? queueStatus : APIStatus.failed}
        placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
      >
        <ScrollView
          style={styles.sectionList}
          showsVerticalScrollIndicator
          nestedScrollEnabled
        >
          {queue.length === 0 ? (
            <Card>
              <Text
                style={[styles.emptyText, { color: colors.text.secondary }]}
              >
                No open reports.
              </Text>
            </Card>
          ) : (
            queue.map((report) => {
              const resolutionReason = reasonByReport[report.id] ?? '';
              const resolutionCategory = categoryByReport[report.id] ?? '';
              const isBusy = busyReportId === report.id;
              return (
                <Card key={report.id} style={styles.card}>
                  <Text
                    style={[styles.cardTitle, { color: colors.text.primary }]}
                  >
                    {report.targetType} #{report.targetId}
                  </Text>
                  <Text
                    style={[styles.cardMeta, { color: colors.text.secondary }]}
                  >
                    Report reason: {report.reason}
                  </Text>
                  <Text
                    style={[styles.cardMeta, { color: colors.text.secondary }]}
                  >
                    Author: {report.targetAuthorName || 'unknown'}
                  </Text>
                  {report.targetUrl ? (
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      Reference: {report.targetUrl}
                    </Text>
                  ) : null}
                  {typeof report.targetSnapshot?.content === 'string' ? (
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      Snapshot: {report.targetSnapshot.content}
                    </Text>
                  ) : null}
                  {report.details ? (
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      Details: {report.details}
                    </Text>
                  ) : null}
                  <TextInput
                    value={resolutionReason}
                    onChangeText={(text) =>
                      setReasonByReport((prev) => ({
                        ...prev,
                        [report.id]: text,
                      }))
                    }
                    placeholder="Removal reason (required)"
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
                  <TextInput
                    value={resolutionCategory}
                    onChangeText={(text) =>
                      setCategoryByReport((prev) => ({
                        ...prev,
                        [report.id]: text,
                      }))
                    }
                    placeholder="Category (optional)"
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
                  <Button
                    title="Remove Content"
                    onPress={() => {
                      void resolveReport(report.id, 'removed');
                    }}
                    disabled={!resolutionReason.trim() || isBusy}
                    loading={isBusy}
                  />
                  <Button
                    title="Reject Report"
                    variant="outline"
                    onPress={() => {
                      void resolveReport(report.id, 'rejected');
                    }}
                    disabled={!resolutionReason.trim() || isBusy}
                  />
                  {canBan && report.targetAuthorId ? (
                    <View style={styles.roleButtonsRow}>
                      <Text
                        style={[
                          styles.cardMeta,
                          { color: colors.text.secondary },
                        ]}
                      >
                        Ban author after remove:
                      </Text>
                      {(['', '1w', '2w', '1m', '3m', 'permanent'] as const).map(
                        (duration) => (
                          <Button
                            key={`ban-duration-${report.id}-${duration || 'none'}`}
                            title={duration ? duration : 'none'}
                            size="sm"
                            variant={
                              (banDurationByReport[report.id] ?? '') ===
                              duration
                                ? 'primary'
                                : 'outline'
                            }
                            onPress={() =>
                              setBanDurationByReport((prev) => ({
                                ...prev,
                                [report.id]: duration,
                              }))
                            }
                          />
                        ),
                      )}
                    </View>
                  ) : null}
                </Card>
              );
            })
          )}
        </ScrollView>
      </ApiStatusView>
    </>
  );
}

export default OpenReports;
