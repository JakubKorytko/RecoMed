import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI, useAPI } from '@api';
import Card from '@components/Card';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { BanDuration } from '#app/Moderation/shared.types';
import type { APITypes } from '@api';
import type { OpenReportsProps } from './types';

function OpenReports({
  refreshHistory,
  canBan,
  banUser,
  busyBanTargetId,
  isWideLayout = false,
}: OpenReportsProps) {
  const {
    value: queue,
    status: queueStatus,
    refresh: refreshQueue,
  } = useAPI('reports$getReviewerQueue', {
    placeholder: [],
  });
  const { content } = useContent();

  const [reasonByReport, setReasonByReport] = useState<Record<number, string>>(
    {},
  );
  const [categoryByReport, setCategoryByReport] = useState<
    Record<number, string>
  >({});
  const [banDurationByReport, setBanDurationByReport] = useState<
    Record<number, '' | BanDuration>
  >({});
  const [busyReportId, setBusyReportId] = useState<number | null>(null);
  const canRenderQueue =
    queueStatus === APIStatus.success || queueStatus === APIStatus.loading;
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
      <Text
        style={[
          styles.sectionTitle,
          isWideLayout ? styles.sectionTitleWide : null,
          { color: colors.text.primary },
        ]}
      >
        {content('moderation.openReportsTitle')}
      </Text>
      <ApiStatusView
        status={canRenderQueue ? queueStatus : APIStatus.failed}
        placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
      >
        <ScrollView
          style={[
            styles.sectionList,
            isWideLayout ? styles.sectionListWide : null,
          ]}
          showsVerticalScrollIndicator
          nestedScrollEnabled
        >
          {queue.length === 0 ? (
            <Card>
              <Text
                style={[styles.emptyText, { color: colors.text.secondary }]}
              >
                {content('moderation.noOpenReports')}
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
                    {content('moderation.reportReason', report.reason)}
                  </Text>
                  <Text
                    style={[styles.cardMeta, { color: colors.text.secondary }]}
                  >
                    {content(
                      'moderation.author',
                      report.targetAuthorName || content('common.unknown'),
                    )}
                  </Text>
                  {report.targetUrl ? (
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content('moderation.reference', report.targetUrl)}
                    </Text>
                  ) : null}
                  {typeof report.targetSnapshot.content === 'string' ? (
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content(
                        'moderation.snapshot',
                        report.targetSnapshot.content,
                      )}
                    </Text>
                  ) : null}
                  {report.details ? (
                    <Text
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content('moderation.details', report.details)}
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
                    placeholder={content('moderation.removalReason')}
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
                    placeholder={content('moderation.category')}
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
                    title={content('moderation.removeContent')}
                    onPress={() => {
                      void resolveReport(report.id, 'removed');
                    }}
                    disabled={!resolutionReason.trim() || isBusy}
                    loading={isBusy}
                  />
                  <Button
                    title={content('moderation.rejectReport')}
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
                        {content('moderation.banAuthorAfterRemove')}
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
