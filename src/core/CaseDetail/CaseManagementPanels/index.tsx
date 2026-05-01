import React from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { APIStatus } from '@api';
import Button from '@components/Button';
import EmptyState from '@components/EmptyState';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import {
  isRecommendationApprover,
  isApprovalBlockedByWarning,
} from '#app/CaseDetail/recommendationAccess';
import type { APITypes, APIStatusValue } from '@api';
import type { ContentFunction } from '@src/content/types';
import type { ThemeColors } from '@src/theme/colors';

type CaseManagementPanelsProps = {
  caseData: APITypes.Cases.MedicalCase;
  historyEvents: APITypes.Cases.CaseWorkflowEvent[] | null;
  historyStatus: APIStatusValue;
  recommendations: APITypes.Cases.RecommendationDraft[] | null;
  recommendationsStatus: APIStatusValue;
  currentUserRole?: string;
  currentUserId?: number;
  colors: ThemeColors;
  content: ContentFunction;
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onStateTransition: (toState: APITypes.Cases.CaseStatus) => Promise<void>;
  onExportCase: () => Promise<void>;
  onOpenRecommendations: () => void;
};

function CaseManagementPanels({
  caseData,
  historyEvents,
  historyStatus,
  recommendations,
  recommendationsStatus,
  currentUserRole,
  currentUserId,
  colors,
  content,
  onApproveRecommendation,
  onStateTransition,
  onExportCase,
  onOpenRecommendations,
}: CaseManagementPanelsProps) {
  const canApprove = isRecommendationApprover({
    role: currentUserRole,
    currentUserId,
    caseData,
  });
  const isAdmin = currentUserRole === 'admin';
  const canExportCaseReport =
    Platform.OS === 'web' && currentUserRole === 'admin';
  const finalRecommendations = (recommendations ?? []).filter(
    (item) => item.isFinal && !item.hasOverrides,
  );
  const aiDraftRecommendations = (recommendations ?? []).filter(
    (item) => item.createdBy === 'ai' && !item.isFinal && !item.hasOverrides,
  );
  const doctorDraftRecommendations = (recommendations ?? []).filter(
    (item) =>
      item.createdBy === 'doctor' && !item.isFinal && !item.hasOverrides,
  );

  return (
    <>
      <View
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
      >
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {content('cases.complianceTitle')}
        </Text>
        <Text style={[styles.meta, { color: colors.text.secondary }]}>
          {content('cases.consentToShare', {
            value: caseData.consentToShare
              ? content('cases.yes')
              : content('cases.no'),
          })}
        </Text>
        <Text style={[styles.meta, { color: colors.text.secondary }]}>
          {content('cases.deidentified', {
            value: caseData.isDeidentified
              ? content('cases.yes')
              : content('cases.no'),
          })}
        </Text>
        <Text style={[styles.meta, { color: colors.text.secondary }]}>
          {content('cases.legalHold', {
            value: caseData.legalHold
              ? content('cases.yes')
              : content('cases.no'),
          })}
        </Text>
      </View>

      {recommendationsStatus === APIStatus.success && recommendations ? (
        <>
          <View style={styles.linkRow}>
            <TouchableOpacity
              style={[
                styles.linkButton,
                {
                  backgroundColor: colors.primary[500] + '12',
                  borderColor: colors.primary[500] + '35',
                },
              ]}
              onPress={onOpenRecommendations}
            >
              <Text style={[styles.linkText, { color: colors.primary[400] }]}>
                Open recommendation review
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.background.secondary },
            ]}
          >
            <Text style={[styles.title, { color: colors.text.primary }]}>
              {content('cases.finalRecommendations')}
            </Text>
            {finalRecommendations.length > 0 ? (
              <ScrollView
                style={styles.sectionList}
                nestedScrollEnabled
                showsVerticalScrollIndicator
              >
                {finalRecommendations.map((item) => (
                  <View key={`final-${item.id}`} style={styles.row}>
                    <Text
                      style={[styles.action, { color: colors.text.primary }]}
                    >
                      {item.text}
                    </Text>
                    <Text
                      style={[styles.meta, { color: colors.text.secondary }]}
                    >
                      {content('cases.approvedBy', {
                        name: item.approvedBy?.name ?? 'Unknown',
                      })}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            ) : (
              <EmptyState
                icon="checkmark-done-outline"
                title="No final recommendation yet"
                description="Approve a reviewed draft to publish the final clinical recommendation."
                actionLabel="Open recommendation review"
                onAction={onOpenRecommendations}
                style={styles.compactEmptyState}
              />
            )}
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.background.secondary },
            ]}
          >
            <Text style={[styles.title, { color: colors.text.primary }]}>
              {content('cases.aiDraftRecommendations')}
            </Text>
            {aiDraftRecommendations.length > 0 ? (
              <ScrollView
                style={styles.sectionList}
                nestedScrollEnabled
                showsVerticalScrollIndicator
              >
                {aiDraftRecommendations.map((item) => (
                  <View key={`ai-${item.id}`} style={styles.recommendationCard}>
                    <Text
                      style={[styles.action, { color: colors.text.primary }]}
                    >
                      {item.text}
                    </Text>
                    <Text
                      style={[styles.meta, { color: colors.text.secondary }]}
                    >
                      {content('cases.confidenceLabel', {
                        confidence: Math.round(item.confidence * 100),
                      })}
                    </Text>
                    <Text
                      style={[styles.meta, { color: colors.text.secondary }]}
                    >
                      {content(`cases.warningStates.${item.warningState}`)}
                    </Text>
                    {canApprove ? (
                      <Button
                        title={content('cases.approveRecommendation')}
                        onPress={() => {
                          void onApproveRecommendation(item.id);
                        }}
                        variant="primary"
                        size="md"
                        disabled={
                          !isAdmin &&
                          isApprovalBlockedByWarning(item.warningState)
                        }
                        style={styles.approveButton}
                      />
                    ) : null}
                    {canApprove &&
                    isApprovalBlockedByWarning(item.warningState) &&
                    !isAdmin ? (
                      <Text
                        style={[styles.warningText, { color: colors.error }]}
                      >
                        Approval is blocked by warning state. Use override or
                        escalation.
                      </Text>
                    ) : null}
                  </View>
                ))}
              </ScrollView>
            ) : (
              <EmptyState
                icon="sparkles-outline"
                title="No AI drafts yet"
                description="Generate or create a draft recommendation to start review."
                actionLabel="Open recommendation review"
                onAction={onOpenRecommendations}
                style={styles.compactEmptyState}
              />
            )}
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.background.secondary },
            ]}
          >
            <Text style={[styles.title, { color: colors.text.primary }]}>
              {content('cases.doctorDraftRecommendations')}
            </Text>
            {doctorDraftRecommendations.length > 0 ? (
              <ScrollView
                style={styles.sectionList}
                nestedScrollEnabled
                showsVerticalScrollIndicator
              >
                {doctorDraftRecommendations.map((item) => (
                  <View
                    key={`doctor-${item.id}`}
                    style={styles.recommendationCard}
                  >
                    <Text
                      style={[styles.action, { color: colors.text.primary }]}
                    >
                      {item.text}
                    </Text>
                    <Text
                      style={[styles.meta, { color: colors.text.secondary }]}
                    >
                      {content('cases.draftBy', {
                        name: item.author?.name ?? 'Unknown',
                      })}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            ) : (
              <EmptyState
                icon="create-outline"
                title="No doctor drafts yet"
                description="Doctor overrides and manual drafts will appear here."
                actionLabel="Open recommendation review"
                onAction={onOpenRecommendations}
                style={styles.compactEmptyState}
              />
            )}
          </View>
        </>
      ) : null}

      <View
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
      >
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {content('cases.workflowHistory')}
        </Text>
        {historyStatus === APIStatus.success &&
        historyEvents &&
        historyEvents.length > 0 ? (
          historyEvents.map((event) => (
            <View key={event.id} style={styles.historyRow}>
              <Text style={[styles.action, { color: colors.text.primary }]}>
                {content(`cases.workflowActions.${event.action}`)}
              </Text>
              <Text style={[styles.meta, { color: colors.text.secondary }]}>
                {event.fromState
                  ? `${event.fromState} -> ${event.toState}`
                  : event.toState}
              </Text>
            </View>
          ))
        ) : (
          <Text style={[styles.meta, { color: colors.text.secondary }]}>
            {content('cases.workflowNoEvents')}
          </Text>
        )}
      </View>

      {caseData.allowedTransitions && caseData.allowedTransitions.length > 0 ? (
        <View style={styles.transitionsContainer}>
          <Text
            style={[
              styles.title,
              { color: colors.text.primary, marginBottom: Sizes.spacing.sm },
            ]}
          >
            {content('cases.availableTransitions')}
          </Text>
          <View style={styles.transitionButtonsRow}>
            {caseData.allowedTransitions.map((nextState) => (
              <TouchableOpacity
                key={nextState}
                style={[
                  styles.transitionButton,
                  { borderColor: colors.border.default },
                ]}
                onPress={() => {
                  void onStateTransition(nextState);
                }}
              >
                <Text
                  style={[
                    styles.transitionButtonText,
                    { color: colors.primary[500] },
                  ]}
                >
                  {nextState.replaceAll('_', ' ')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : null}

      {canExportCaseReport ? (
        <View style={styles.transitionsContainer}>
          <TouchableOpacity
            style={[
              styles.exportButton,
              {
                backgroundColor: colors.primary[500],
                borderColor: colors.primary[500],
              },
            ]}
            onPress={() => {
              void onExportCase();
            }}
          >
            <Text style={[styles.exportButtonText, { color: '#FFFFFF' }]}>
              {content('cases.exportCaseReport')}
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
  },
  title: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.md,
  },
  row: {
    marginBottom: Sizes.spacing.sm,
  },
  historyRow: {
    marginBottom: Sizes.spacing.sm,
    paddingBottom: Sizes.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(148, 163, 184, 0.15)',
  },
  action: {
    ...Typography.body.lg,
  },
  meta: {
    ...Typography.body.md,
  },
  warningText: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.xs,
  },
  transitionsContainer: {
    marginBottom: Sizes.spacing.lg,
  },
  linkRow: {
    marginBottom: Sizes.spacing.md,
  },
  linkButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.md,
  },
  linkText: {
    ...Typography.title.md,
  },
  transitionButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  transitionButton: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    marginTop: Sizes.spacing.xs,
  },
  transitionButtonText: {
    ...Typography.label.md,
    textTransform: 'capitalize',
  },
  recommendationCard: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionList: {
    maxHeight: 420,
  },
  approveButton: {
    marginTop: Sizes.spacing.sm,
  },
  compactEmptyState: {
    paddingVertical: Sizes.spacing.lg,
    paddingHorizontal: Sizes.spacing.md,
  },
  exportButton: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.sm,
    alignSelf: 'flex-start',
    marginTop: Sizes.spacing.xs,
  },
  exportButtonText: {
    ...Typography.label.md,
    fontWeight: '700',
  },
});

export default CaseManagementPanels;
