import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import {
  isApprovalBlockedByWarning,
  isRecommendationApprover,
} from '#app/CaseDetail/recommendationAccess';
import styles from '#app/Cases/CaseManagementPanels/CaseManagementRecommendationsList/styles';
import EmptyState from '@components/EmptyState';
import Button from '@components/Button';
import type { CaseManagementRecommendationsListProps } from '#app/Cases/CaseManagementPanels/CaseManagementRecommendationsList/types';

function CaseManagementRecommendationsList({
  caseData,
  onApproveRecommendation,
  onOpenRecommendations,
  recommendations,
}: CaseManagementRecommendationsListProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();

  const canApprove = isRecommendationApprover({
    role: currentUser?.role,
    currentUserId: currentUser?.id,
    caseData,
  });
  const isAdmin = currentUser?.role === 'admin';

  const finalRecommendations = recommendations.filter(
    (item) => item.isFinal && !item.hasOverrides,
  );
  const aiDraftRecommendations = recommendations.filter(
    (item) => item.createdBy === 'ai' && !item.isFinal && !item.hasOverrides,
  );
  const doctorDraftRecommendations = recommendations.filter(
    (item) =>
      item.createdBy === 'doctor' && !item.isFinal && !item.hasOverrides,
  );

  return (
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
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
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
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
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
                {canApprove ? (
                  <Button
                    title={content('cases.approveRecommendation')}
                    onPress={() => {
                      void onApproveRecommendation(item.id);
                    }}
                    variant="primary"
                    size="md"
                    disabled={
                      !isAdmin && isApprovalBlockedByWarning(item.warningState)
                    }
                    style={styles.approveButton}
                  />
                ) : null}
                {canApprove &&
                isApprovalBlockedByWarning(item.warningState) &&
                !isAdmin ? (
                  <Text style={[styles.warningText, { color: colors.error }]}>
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
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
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
              <View key={`doctor-${item.id}`} style={styles.recommendationCard}>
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
  );
}

export default CaseManagementRecommendationsList;
