import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { APIStatus } from '@api';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import ExportCaseButton from '#app/Cases/CaseManagementPanels/ExportCaseButton';
import styles from '#app/Cases/CaseManagementPanels/CaseManagementRecommendationsList/styles';
import CaseManagementRecommendationsList from '#app/Cases/CaseManagementPanels/CaseManagementRecommendationsList';
import type { CaseManagementPanelsProps } from '#app/CaseDetail/CaseManagementPanels/types';

function CaseManagementPanels({
  caseData,
  historyEvents,
  historyStatus,
  recommendations,
  recommendationsStatus,
  onApproveRecommendation,
  onStateTransition,
  onOpenRecommendations,
}: CaseManagementPanelsProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const { currentUser } = useDataBank();
  const transitions = contentGroup('cases.status');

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

      {recommendationsStatus === APIStatus.success && recommendations && (
        <CaseManagementRecommendationsList
          recommendations={recommendations}
          onApproveRecommendation={onApproveRecommendation}
          onOpenRecommendations={onOpenRecommendations}
          caseData={caseData}
        />
      )}

      <View
        style={[styless.card, { backgroundColor: colors.background.secondary }]}
      >
        <Text style={[styless.title, { color: colors.text.primary }]}>
          {content('cases.workflowHistory')}
        </Text>
        {historyStatus === APIStatus.success &&
        historyEvents &&
        historyEvents.length > 0 ? (
          historyEvents.map((event) => (
            <View key={event.id} style={styless.historyRow}>
              <Text style={[styless.action, { color: colors.text.primary }]}>
                {content(`cases.workflowActions.${event.action}`)}
              </Text>
              <Text style={[styless.meta, { color: colors.text.secondary }]}>
                {event.fromState
                  ? `${event.fromState} -> ${event.toState}`
                  : event.toState}
              </Text>
            </View>
          ))
        ) : (
          <Text style={[styless.meta, { color: colors.text.secondary }]}>
            {content('cases.workflowNoEvents')}
          </Text>
        )}
      </View>

      {caseData.allowedTransitions && caseData.allowedTransitions.length > 0 ? (
        <View style={styless.transitionsContainer}>
          <Text
            style={[
              styless.title,
              { color: colors.text.primary, marginBottom: Sizes.spacing.sm },
            ]}
          >
            {content('cases.availableTransitions')}
          </Text>
          <View style={styless.transitionButtonsRow}>
            {caseData.allowedTransitions.map((nextState) => (
              <TouchableOpacity
                key={nextState}
                style={[
                  styless.transitionButton,
                  { borderColor: colors.border.default },
                ]}
                onPress={() => {
                  void onStateTransition(nextState);
                }}
              >
                <Text
                  style={[
                    styless.transitionButtonText,
                    { color: colors.primary[500] },
                  ]}
                >
                  {transitions[nextState]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : null}

      <ExportCaseButton
        caseData={caseData}
        currentUserRole={currentUser?.role}
      />
    </>
  );
}

const styless = StyleSheet.create({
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
});

export default CaseManagementPanels;
