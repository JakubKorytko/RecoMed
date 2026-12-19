import React from 'react';
import { Text, View } from 'react-native';
import FormField from '@components/FormField';
import withAlpha from '@src/theme/withAlpha';
import ScrollView from '@components/ScrollView';
import { APIStatus } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import styles from './styles';
import type { OpenReportsContentProps } from './types';

function OpenReportsContent({
  queue,
  queueStatus,
  reasonByReport,
  categoryByReport,
  banDurationByReport,
  busyReportId,
  canBan,
  isWideLayout = false,
  resolveReport,
  setReasonByReport,
  setCategoryByReport,
  setBanDurationByReport,
}: OpenReportsContentProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const canRenderQueue =
    queueStatus === APIStatus.success || queueStatus === APIStatus.loading;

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
                  <FormField
                    label={content('moderation.removalReason')}
                    value={resolutionReason}
                    onChangeText={(text) =>
                      setReasonByReport((prev) => ({
                        ...prev,
                        [report.id]: text,
                      }))
                    }
                  />
                  <FormField
                    label={content('moderation.category')}
                    value={resolutionCategory}
                    onChangeText={(text) =>
                      setCategoryByReport((prev) => ({
                        ...prev,
                        [report.id]: text,
                      }))
                    }
                  />
                  <Button
                    title={content('moderation.removeContent')}
                    variant="outline"
                    style={{
                      borderColor: colors.error,
                      backgroundColor: withAlpha(colors.error, 'subtle'),
                    }}
                    textStyle={{ color: colors.error }}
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
                      {(['', ...values.banDuration] as const).map(
                        (duration) => (
                          <Button
                            key={`ban-duration-${report.id}-${duration || 'none'}`}
                            title={duration ? duration : 'none'}
                            size="sm"
                            variant="outline"
                            style={
                              (banDurationByReport[report.id] ?? '') ===
                              duration
                                ? {
                                    borderColor: colors.primary[500],
                                    backgroundColor: withAlpha(
                                      colors.primary[500],
                                      'soft',
                                    ),
                                  }
                                : { borderColor: colors.border.default }
                            }
                            textStyle={
                              (banDurationByReport[report.id] ?? '') ===
                              duration
                                ? { color: colors.primary[500] }
                                : { color: colors.text.secondary }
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

export default OpenReportsContent;
