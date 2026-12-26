import { View, Text } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, APISessionCache, callAPI } from '@api';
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
      title: content('common.actionFailedTitle'),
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
      body: { recommendationId, seenEditedAt: caseData?.editedAt },
    });
    if (result.status !== APIStatus.success) {
      notifyFailure(content('cases.recommendationApprovalFailedMessage'));
      APISessionCache.invalidateCaseData(id);
      return;
    }
    await refreshAll();
  };

  const pendingAIDrafts = recommendations.filter(
    (item) => item.createdBy === 'ai' && !item.isFinal && !item.hasOverrides,
  );

  const pendingDoctorDrafts = recommendations.filter(
    (item) =>
      item.createdBy === 'doctor' && !item.isFinal && !item.hasOverrides,
  );

  const finalDrafts = recommendations.filter(
    (item) => item.isFinal && !item.hasOverrides,
  );

  const renderRecommendation = (
    item: APITypes.Cases.RecommendationDraftCard,
  ) => (
    <Recommendation
      key={item.id}
      item={item}
      caseId={caseData?.id ?? Number(id)}
      caseData={caseData}
      handleApprove={handleApprove}
      handleDeleteRecommendation={handleDeleteRecommendation}
      startOverride={startOverride}
      canManage={canManage}
    />
  );

  return (
    <>
      <View
        style={[
          styles.section,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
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

      <View
        style={[
          styles.section,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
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

      <View
        style={[
          styles.section,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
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
