import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import ScrollView from '@components/ScrollView';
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
import withAlpha from '@src/theme/withAlpha';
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
              backgroundColor: withAlpha(colors.primary[500], 'subtle'),
              borderColor: withAlpha(colors.primary[500], 'strong'),
            },
          ]}
          onPress={onOpenRecommendations}
        >
          <Text style={[styles.linkText, { color: colors.primary[400] }]}>
            {content('recommendations.openRecommendationReview')}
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
            scrollBarPadding={16}
            showsVerticalScrollIndicator
          >
            {finalRecommendations.map((item) => (
              <View key={`final-${item.id}`} style={styles.row}>
                <Text style={[styles.action, { color: colors.text.primary }]}>
                  {item.text}
                </Text>
                <Text style={[styles.meta, { color: colors.text.secondary }]}>
                  {content('cases.approvedBy', {
                    name: item.approvedBy?.name ?? content('common.unknown'),
                  })}
                </Text>
              </View>
            ))}
          </ScrollView>
        ) : (
          <EmptyState
            icon="checkmark-done-outline"
            title={content('recommendations.noFinalRecommendationYet')}
            description={content('recommendations.approveReviewToPublish')}
            actionLabel={content('recommendations.openRecommendationReview')}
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
            scrollBarPadding={16}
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
                    {content('recommendations.approvalIsBlocked')}
                  </Text>
                ) : null}
              </View>
            ))}
          </ScrollView>
        ) : (
          <EmptyState
            icon="sparkles-outline"
            title={content('recommendations.noAiDraftsYet')}
            description={content('recommendations.generateOrCreateADraft')}
            actionLabel={content('recommendations.openRecommendationReview')}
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
            scrollBarPadding={16}
            showsVerticalScrollIndicator
          >
            {doctorDraftRecommendations.map((item) => (
              <View key={`doctor-${item.id}`} style={styles.recommendationCard}>
                <Text style={[styles.action, { color: colors.text.primary }]}>
                  {item.text}
                </Text>
                <Text style={[styles.meta, { color: colors.text.secondary }]}>
                  {content('cases.draftBy', {
                    name: item.author?.name ?? content('common.unknown'),
                  })}
                </Text>
              </View>
            ))}
          </ScrollView>
        ) : (
          <EmptyState
            icon="create-outline"
            title={content('recommendations.noDoctorDraftsYet')}
            description={content('recommendations.doctorOverridesAppearHere')}
            actionLabel={content('recommendations.openRecommendationReview')}
            onAction={onOpenRecommendations}
            style={styles.compactEmptyState}
          />
        )}
      </View>
    </>
  );
}

export default CaseManagementRecommendationsList;
