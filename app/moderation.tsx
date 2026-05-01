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
import {
  canAccessModerationPanel,
  canManageRoles,
} from '@src/utils/moderationAccess';
import type { APITypes } from '@api';

const ROLE_OPTIONS = [
  'physician',
  'specialist',
  'resident',
  'admin',
  'moderator',
  'support_staff',
] as const;

type RoleOption = (typeof ROLE_OPTIONS)[number];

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
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [roleBusyUserId, setRoleBusyUserId] = useState<number | null>(null);
  const [roleFeedback, setRoleFeedback] = useState<string>('');
  const {
    value: foundUsers,
    status: usersStatus,
    refresh: refreshUsers,
  } = useAPI('user$searchPhysicians', {
    weak: true,
    placeholder: [],
    query: userSearchQuery.trim() || undefined,
  });
  const {
    value: roleChanges,
    status: roleChangesStatus,
    refresh: refreshRoleChanges,
  } = useAPI('user$getRoleChangeHistory', {
    placeholder: [],
  });

  const isReviewer = canAccessModerationPanel(currentUser?.role);
  const isAdmin = canManageRoles(currentUser?.role);

  const canRenderQueue =
    queueStatus === APIStatus.success || queueStatus === APIStatus.loading;
  const canRenderHistory =
    historyStatus === APIStatus.success || historyStatus === APIStatus.loading;

  const queue = useMemo(() => openReports ?? [], [openReports]);
  const history = useMemo(() => historyReports ?? [], [historyReports]);
  const users = useMemo(
    () =>
      (foundUsers ?? []).filter((user) => user.id !== currentUser?.id) as
        | APITypes.User.User[]
        | [],
    [foundUsers, currentUser?.id],
  );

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

  const changeUserRole = async (userId: number, role: RoleOption) => {
    if (roleBusyUserId !== null) return;
    setRoleBusyUserId(userId);
    setRoleFeedback('');
    const result = await callAPI('user$changeUserRole', {
      params: { userId: userId.toString() },
      body: { role },
    });
    setRoleBusyUserId(null);
    if (result.status === APIStatus.success) {
      setRoleFeedback(`Updated user #${userId} role to ${role}.`);
      await refreshUsers();
      await refreshRoleChanges();
      return;
    }
    setRoleFeedback(`Failed to update user #${userId} role.`);
  };

  const renderAdminUserSearch = () => {
    if (!userSearchQuery.trim()) {
      return (
        <Card>
          <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
            Type a query to find users.
          </Text>
        </Card>
      );
    }

    if (users.length === 0) {
      return (
        <Card>
          <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
            No users found.
          </Text>
        </Card>
      );
    }

    return users.map((user) => (
      <Card key={`user-${user.id}`} style={styles.card}>
        <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
          {user.name} (#{user.id})
        </Text>
        <Text style={[styles.cardMeta, { color: colors.text.secondary }]}>
          Current role: {user.role}
        </Text>
        <View style={styles.roleButtonsRow}>
          {ROLE_OPTIONS.map((role) => (
            <Button
              key={`${user.id}-${role}`}
              title={role}
              size="sm"
              variant={user.role === role ? 'primary' : 'outline'}
              onPress={() => {
                void changeUserRole(user.id, role);
              }}
              disabled={user.role === role || roleBusyUserId === user.id}
              loading={roleBusyUserId === user.id}
              style={styles.roleButton}
            />
          ))}
        </View>
      </Card>
    ));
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

          {isAdmin ? (
            <>
              <Text
                style={[styles.sectionTitle, { color: colors.text.primary }]}
              >
                Admin Role Management
              </Text>
              <Card style={styles.card}>
                <TextInput
                  value={userSearchQuery}
                  onChangeText={setUserSearchQuery}
                  placeholder="Search users by name/specialization/hospital"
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
                {roleFeedback ? (
                  <Text
                    style={[styles.cardMeta, { color: colors.text.secondary }]}
                  >
                    {roleFeedback}
                  </Text>
                ) : null}
              </Card>

              <ApiStatusView
                status={
                  userSearchQuery.trim() ? usersStatus : APIStatus.success
                }
                placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
              >
                {renderAdminUserSearch()}
              </ApiStatusView>

              <Text
                style={[styles.sectionTitle, { color: colors.text.primary }]}
              >
                Role Change History
              </Text>
              <ApiStatusView
                status={roleChangesStatus}
                placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
              >
                {(roleChanges ?? []).length === 0 ? (
                  <Card>
                    <Text
                      style={[
                        styles.emptyText,
                        { color: colors.text.secondary },
                      ]}
                    >
                      No role changes recorded.
                    </Text>
                  </Card>
                ) : (
                  (roleChanges ?? []).map((event) => (
                    <Card key={`role-event-${event.id}`} style={styles.card}>
                      <Text
                        style={[
                          styles.cardTitle,
                          { color: colors.text.primary },
                        ]}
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
                        Changed by: {event.actor?.name || event.actorUsername}
                      </Text>
                      <Text
                        style={[
                          styles.cardMeta,
                          { color: colors.text.secondary },
                        ]}
                      >
                        At: {event.changedAt}
                      </Text>
                    </Card>
                  ))
                )}
              </ApiStatusView>
            </>
          ) : null}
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
  roleButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xs,
  },
  roleButton: {
    marginRight: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.xs,
  },
});

export default ModerationScreen;
