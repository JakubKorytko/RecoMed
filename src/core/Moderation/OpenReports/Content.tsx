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
import INPUT_LIMITS from '@src/constants/inputLimits';
import ReportFacts from './ReportFacts';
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
  const { content, contentGroup } = useContent();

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
              const isProfile = report.targetType === 'profile';
              const isReasonTooShort =
                resolutionReason.trim().length < values.minReasonLength;
              return (
                <Card key={report.id} style={styles.card}>
                  <Text
                    style={[styles.cardTitle, { color: colors.text.primary }]}
                  >
                    {contentGroup('moderation.targetTypes')[report.targetType]}{' '}
                    #{report.targetId}
                  </Text>
                  <ReportFacts report={report} />
                  <FormField
                    label={content('moderation.removalReason')}
                    value={resolutionReason}
                    maxLength={INPUT_LIMITS.resolutionReason}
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
                    maxLength={INPUT_LIMITS.resolutionCategory}
                    onChangeText={(text) =>
                      setCategoryByReport((prev) => ({
                        ...prev,
                        [report.id]: text,
                      }))
                    }
                  />
                  <View style={styles.actionRow}>
                    {!isProfile || canBan ? (
                      <Button
                        title={content(
                          isProfile
                            ? 'moderation.banUser'
                            : 'moderation.removeContent',
                        )}
                        variant="outline"
                        style={
                          isReasonTooShort
                            ? undefined
                            : {
                                borderColor: colors.error,
                                backgroundColor: withAlpha(
                                  colors.error,
                                  'subtle',
                                ),
                              }
                        }
                        textStyle={
                          isReasonTooShort ? undefined : { color: colors.error }
                        }
                        onPress={() => {
                          void resolveReport(report.id, 'removed');
                        }}
                        disabled={
                          isReasonTooShort ||
                          isBusy ||
                          (isProfile && !banDurationByReport[report.id])
                        }
                        loading={isBusy}
                      />
                    ) : null}
                    <Button
                      title={content('moderation.rejectReport')}
                      variant="outline"
                      onPress={() => {
                        void resolveReport(report.id, 'rejected');
                      }}
                      disabled={isReasonTooShort || isBusy}
                    />
                  </View>
                  {canBan && report.targetAuthorId ? (
                    <View style={styles.banBlock}>
                      <Text
                        style={[
                          styles.cardMeta,
                          { color: colors.text.secondary },
                        ]}
                      >
                        {content(
                          isProfile
                            ? 'moderation.chooseBanDuration'
                            : 'moderation.banAuthorAfterRemove',
                        )}
                      </Text>
                      <View style={styles.roleButtonsRow}>
                        {(['', ...values.banDuration] as const).map(
                          (duration) => (
                            <Button
                              key={`ban-duration-${report.id}-${duration || 'none'}`}
                              title={content(
                                'moderation.durationName',
                                duration || 'none',
                              )}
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
