import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import PhysicianPickerModal from '@components/PhysicianPickerModal';
import CaseParticipants from '#app/CaseDetail/CaseParticipants';
import Sizes from '@src/theme/sizes';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import AuditLogButton from '#app/Cases/CaseManagementPanels/AuditLogButton';
import ExportCaseButton from '#app/Cases/CaseManagementPanels/ExportCaseButton';
import CaseManagementRecommendationsList from '#app/Cases/CaseManagementPanels/CaseManagementRecommendationsList';
import styles from './styles';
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
  onRetryRecommendations,
  onRetryHistory,
  onParticipantsChanged,
}: CaseManagementPanelsProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const { currentUser } = useDataBank();
  const transitions = contentGroup('cases.status');
  const [escalating, setEscalating] = useState(false);
  // Others can still escalate, without choosing who gives the second opinion.
  const canNameReviewer =
    currentUser?.role === 'admin' ||
    [
      caseData.author.id,
      caseData.currentAssignee?.id,
      caseData.secondOpinionAssignee?.id,
    ].includes(currentUser?.id);

  return (
    <>
      <CaseParticipants caseData={caseData} onChanged={onParticipantsChanged} />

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

      <ApiStatusView
        status={recommendationsStatus}
        onRetry={onRetryRecommendations}
        placeholderItemStyle={styles.statusPlaceholder}
      >
        {recommendations ? (
          <CaseManagementRecommendationsList
            recommendations={recommendations}
            onApproveRecommendation={onApproveRecommendation}
            onOpenRecommendations={onOpenRecommendations}
            caseData={caseData}
          />
        ) : null}
      </ApiStatusView>

      <View
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
      >
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {content('cases.workflowHistory')}
        </Text>
        <ApiStatusView
          status={historyStatus}
          onRetry={onRetryHistory}
          placeholderItemStyle={styles.statusPlaceholder}
        >
          {historyEvents && historyEvents.length > 0 ? (
            historyEvents.map((event) => (
              <View key={event.id} style={styles.historyRow}>
                <Text style={[styles.action, { color: colors.text.primary }]}>
                  {content(`cases.workflowActions.${event.action}`)}
                </Text>
                <Text style={[styles.meta, { color: colors.text.secondary }]}>
                  {[event.fromState, event.toState]
                    .filter((state) => state !== '')
                    .map((state) => transitions[state])
                    .join(' -> ')}
                </Text>
              </View>
            ))
          ) : (
            <Text style={[styles.meta, { color: colors.text.secondary }]}>
              {content('cases.workflowNoEvents')}
            </Text>
          )}
        </ApiStatusView>
      </View>

      {caseData.allowedTransitions.length > 0 ? (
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
                  if (nextState === 'escalated' && canNameReviewer) {
                    setEscalating(true);
                    return;
                  }
                  void onStateTransition(nextState);
                }}
              >
                <Text
                  style={[
                    styles.transitionButtonText,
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

      <PhysicianPickerModal
        visible={escalating}
        title={content('cases.participants.pickSecondOpinion')}
        selectedIds={[]}
        excludedIds={[
          caseData.author.id,
          caseData.currentAssignee?.id ?? 0,
          currentUser?.id ?? 0,
        ]}
        onConfirm={([id]) => {
          setEscalating(false);
          void onStateTransition('escalated', id);
        }}
        onClose={() => setEscalating(false)}
      />

      {currentUser?.role === 'admin' ? (
        <AuditLogButton caseId={String(caseData.id)} />
      ) : null}
      <ExportCaseButton
        caseData={caseData}
        currentUserRole={currentUser?.role}
      />
    </>
  );
}

export default CaseManagementPanels;
