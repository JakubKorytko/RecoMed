import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '@components/Header';
import Card from '@components/Card';
import Button from '@components/Button';
import ApiStatusView from '@components/ApiStatusView';
import { APIStatus, callAPI, useAPI } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';
import type { APITypes } from '@api';

const isReviewerRole = (role?: APITypes.User.UserRole) =>
  role === 'admin' || role === 'moderator' || role === 'support_staff';

function ModerationScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { currentUser } = useDataBank();
  const {
    value: openReports,
    status: queueStatus,
    refresh: refreshQueue,
  } = useAPI('reports$getReviewerQueue', {
    placeholder: [],
  });
  const {
    value: historyReports,
    status: historyStatus,
    refresh: refreshHistory,
  } = useAPI('reports$getReviewerHistory', {
    placeholder: [],
  });
  const [reasonByReport, setReasonByReport] = useState<Record<number, string>>(
    {},
  );
  const [categoryByReport, setCategoryByReport] = useState<
    Record<number, string>
  >({});
  const [busyReportId, setBusyReportId] = useState<number | null>(null);

  const isReviewer = isReviewerRole(currentUser?.role);

  const canRenderQueue =
    queueStatus === APIStatus.success || queueStatus === APIStatus.loading;
  const canRenderHistory =
    historyStatus === APIStatus.success || historyStatus === APIStatus.loading;

  const queue = useMemo(() => openReports ?? [], [openReports]);
  const history = useMemo(() => historyReports ?? [], [historyReports]);

  const resolveReport = async (reportId: number) => {
    const reason = (reasonByReport[reportId] ?? '').trim();
    const category = (categoryByReport[reportId] ?? '').trim();
    if (!reason || busyReportId !== null) return;
    setBusyReportId(reportId);
    const result = await callAPI('reports$resolveReport', {
      params: { reportId: reportId.toString() },
      body: {
        action: 'removed',
        reason,
        category: category || undefined,
      },
    });
    setBusyReportId(null);
    if (result.status === APIStatus.success) {
      setReasonByReport((prev) => ({ ...prev, [reportId]: '' }));
      setCategoryByReport((prev) => ({ ...prev, [reportId]: '' }));
      await refreshQueue();
      await refreshHistory();
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title="Moderation" showBack onBack={() => router.back()} />
      {!isReviewer ? (
        <View style={styles.unauthorizedContainer}>
          <Text
            style={[styles.unauthorizedText, { color: colors.text.secondary }]}
          >
            You do not have reviewer access.
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Open Reports
          </Text>
          <ApiStatusView
            status={canRenderQueue ? queueStatus : APIStatus.failed}
            placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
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
                      style={[
                        styles.cardMeta,
                        { color: colors.text.secondary },
                      ]}
                    >
                      Report reason: {report.reason}
                    </Text>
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
                        void resolveReport(report.id);
                      }}
                      disabled={!resolutionReason.trim() || isBusy}
                      loading={isBusy}
                    />
                  </Card>
                );
              })
            )}
          </ApiStatusView>

          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Removal History
          </Text>
          <ApiStatusView
            status={canRenderHistory ? historyStatus : APIStatus.failed}
            placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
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
          </ApiStatusView>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
    gap: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.sm,
  },
  card: {
    gap: Sizes.spacing.sm,
  },
  cardTitle: {
    ...Typography.title.sm,
    color: Colors.text.primary,
  },
  cardMeta: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
  },
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },
  unauthorizedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
  },
  unauthorizedText: {
    ...Typography.body.md,
    textAlign: 'center',
  },
});

export default ModerationScreen;
