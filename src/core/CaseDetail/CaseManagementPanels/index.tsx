import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { APIStatus } from '@api';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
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
  colors: ThemeColors;
  content: ContentFunction;
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onStateTransition: (toState: APITypes.Cases.CaseStatus) => Promise<void>;
  onExportCase: () => Promise<void>;
};

function CaseManagementPanels({
  caseData,
  historyEvents,
  historyStatus,
  recommendations,
  recommendationsStatus,
  currentUserRole,
  colors,
  content,
  onApproveRecommendation,
  onStateTransition,
  onExportCase,
}: CaseManagementPanelsProps) {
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
          <View
            style={[
              styles.card,
              { backgroundColor: colors.background.secondary },
            ]}
          >
            <Text style={[styles.title, { color: colors.text.primary }]}>
              {content('cases.finalRecommendations')}
            </Text>
            {recommendations
              .filter((item) => item.isFinal)
              .map((item) => (
                <View key={`final-${item.id}`} style={styles.row}>
                  <Text style={[styles.action, { color: colors.text.primary }]}>
                    {item.text}
                  </Text>
                  <Text style={[styles.meta, { color: colors.text.secondary }]}>
                    {content('cases.approvedBy', {
                      name: item.approvedBy?.name ?? 'Unknown',
                    })}
                  </Text>
                </View>
              ))}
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
            {recommendations
              .filter((item) => item.createdBy === 'ai' && !item.isFinal)
              .map((item) => (
                <View key={`ai-${item.id}`} style={styles.recommendationCard}>
                  <Text style={[styles.action, { color: colors.text.primary }]}>
                    {item.text}
                  </Text>
                  <Text style={[styles.meta, { color: colors.text.secondary }]}>
                    {content('cases.confidenceLabel', {
                      confidence: Math.round(item.confidence * 100),
                    })}
                  </Text>
                  <Text style={[styles.meta, { color: colors.text.secondary }]}>
                    {content(`cases.warningStates.${item.warningState}`)}
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.transitionButton,
                      { borderColor: colors.border.default },
                    ]}
                    onPress={() => {
                      void onApproveRecommendation(item.id);
                    }}
                  >
                    <Text
                      style={[
                        styles.transitionButtonText,
                        { color: colors.primary[500] },
                      ]}
                    >
                      {content('cases.approveRecommendation')}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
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
            {recommendations
              .filter((item) => item.createdBy === 'doctor' && !item.isFinal)
              .map((item) => (
                <View
                  key={`doctor-${item.id}`}
                  style={styles.recommendationCard}
                >
                  <Text style={[styles.action, { color: colors.text.primary }]}>
                    {item.text}
                  </Text>
                  <Text style={[styles.meta, { color: colors.text.secondary }]}>
                    {content('cases.draftBy', {
                      name: item.author?.name ?? 'Unknown',
                    })}
                  </Text>
                </View>
              ))}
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
            <View key={event.id} style={styles.row}>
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

      {currentUserRole === 'admin' ? (
        <View style={styles.transitionsContainer}>
          <TouchableOpacity
            style={[
              styles.transitionButton,
              { borderColor: colors.border.default },
            ]}
            onPress={() => {
              void onExportCase();
            }}
          >
            <Text
              style={[
                styles.transitionButtonText,
                { color: colors.primary[500] },
              ]}
            >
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
    ...Typography.label.md,
    marginBottom: Sizes.spacing.sm,
  },
  row: {
    marginBottom: Sizes.spacing.sm,
  },
  action: {
    ...Typography.body.md,
  },
  meta: {
    ...Typography.body.sm,
  },
  transitionsContainer: {
    marginBottom: Sizes.spacing.lg,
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
    ...Typography.label.sm,
    textTransform: 'capitalize',
  },
  recommendationCard: {
    marginBottom: Sizes.spacing.md,
  },
});

export default CaseManagementPanels;
