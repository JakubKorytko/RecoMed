import { View, Text, ScrollView } from 'react-native';
import { useMemo } from 'react';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI } from '@api';
import { useModal } from '@src/context/ModalContext';
import Recommendation from '#app/Recommendations/Recommendation';
import styles from './styles';
import type { APITypes } from '@api';
import type { RecommendationsListProps } from '#app/Recommendations/RecommendationsList/types';

function RecommendationsList({
  caseData,
  startOverride,
  canManage,
  recommendations,
  clearDraftEditor,
  refreshAll,
  overrideTargetId,
  id,
}: RecommendationsListProps) {
  const { content } = useContent();
  const { colors } = useTheme();
  const { showModal } = useModal();

  const notifyFailure = (message: string) => {
    showModal({
      title: content('common.reportFailedTitle'),
      message,
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleDeleteRecommendation = async (recommendationId: number) => {
    const result = await callAPI('cases$deleteRecommendation', {
      params: { caseId: id },
      body: { recommendationId },
    });
    if (result.status !== APIStatus.success) {
      notifyFailure(content('cases.workflowUpdateFailedMessage'));
      return;
    }
    if (overrideTargetId === recommendationId) {
      clearDraftEditor();
    }
    await refreshAll();
  };

  const handleApprove = async (recommendationId: number) => {
    const alreadyFinal = recommendations.some(
      (item) => item.id === recommendationId && item.isFinal,
    );
    if (alreadyFinal) {
      notifyFailure(content('recommendations.alreadyApproved'));
      return;
    }

    const result = await callAPI('cases$approveRecommendation', {
      params: { caseId: id },
      body: { recommendationId },
    });
    if (result.status !== APIStatus.success) {
      notifyFailure(content('cases.recommendationApprovalFailedMessage'));
      return;
    }
    await refreshAll();
  };

  const pendingAIDrafts = useMemo(
    () =>
      recommendations.filter(
        (item) =>
          item.createdBy === 'ai' && !item.isFinal && !item.hasOverrides,
      ),
    [recommendations],
  );
  const pendingDoctorDrafts = useMemo(
    () =>
      recommendations.filter(
        (item) =>
          item.createdBy === 'doctor' && !item.isFinal && !item.hasOverrides,
      ),
    [recommendations],
  );
  const finalDrafts = useMemo(
    () => recommendations.filter((item) => item.isFinal && !item.hasOverrides),
    [recommendations],
  );

  const renderRecommendation = (item: APITypes.Cases.RecommendationDraft) => (
    <Recommendation
      item={item}
      caseData={caseData}
      handleApprove={handleApprove}
      handleDeleteRecommendation={handleDeleteRecommendation}
      startOverride={startOverride}
      canManage={canManage}
    />
  );

  return (
    <>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {content('cases.finalRecommendations')}
        </Text>
        {finalDrafts.length > 0 ? (
          finalDrafts.map(renderRecommendation)
        ) : (
          <Text style={[styles.meta, { color: colors.text.secondary }]}>
            {content('recommendations.noFinalRecommendationYet')}
          </Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {content('cases.aiDraftRecommendations')}
        </Text>
        {pendingAIDrafts.length > 0 ? (
          <ScrollView
            style={styles.sectionList}
            nestedScrollEnabled
            showsVerticalScrollIndicator
          >
            {pendingAIDrafts.map(renderRecommendation)}
          </ScrollView>
        ) : (
          <Text style={[styles.meta, { color: colors.text.secondary }]}>
            {content('recommendations.noAiDraftsYet')}
          </Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {content('cases.doctorDraftRecommendations')}
        </Text>
        {pendingDoctorDrafts.length > 0 ? (
          <ScrollView
            style={styles.sectionList}
            nestedScrollEnabled
            showsVerticalScrollIndicator
          >
            {pendingDoctorDrafts.map(renderRecommendation)}
          </ScrollView>
        ) : (
          <Text style={[styles.meta, { color: colors.text.secondary }]}>
            {content('recommendations.noDoctorDraftsYet')}
          </Text>
        )}
      </View>
    </>
  );
}

export default RecommendationsList;
