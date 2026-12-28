import { useLocalSearchParams } from 'expo-router';
import React, { useState, useRef } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { APIStatus, callAPI, useAPI } from '@api';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { isRecommendationManager } from '#app/CaseDetail/recommendationAccess';
import RecommendationsList from '#app/Recommendations/RecommendationsList';
import RecommendationsManager from '#app/Recommendations/RecommendationsManager';
import FormKeyboardRoot from '@components/KeyboardAvoidingView/FormKeyboardRoot';
import scrollToCard from '#app/Recommendations/scrollToCard';
import type { ScrollViewRef } from '@components/ScrollView/types';
import type { DraftCard } from '#app/Recommendations/RecommendationsManager/types';
import type { APITypes } from '@api';
import type { URLParamsWithID } from '@src/types/misc';

function RecommendationsScreen() {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { content, language } = useContent();
  const { showModal } = useModal();
  const { currentUser } = useDataBank();
  const { value: caseData } = useAPI('cases$getCaseById', {
    caseId: id,
  });
  const {
    value: recommendations,
    status: recommendationsStatus,
    refresh: refreshRecommendations,
  } = useAPI('cases$getRecommendations', { caseId: id, placeholder: [] });
  const { value: reviewEvents, refresh: refreshReviewEvents } = useAPI(
    'cases$getRecommendationEvents',
    { caseId: id, placeholder: [] },
  );
  const [draftCard, setDraftCard] = useState<DraftCard>({
    text: '',
    rationale: '',
    overrideTargetId: null,
    mode: 'create',
  });

  /* eslint-disable no-restricted-syntax -- Native views measured when an override starts */
  const draftCardRef = useRef<View>(null);
  const contentRef = useRef<View>(null);
  /* eslint-enable no-restricted-syntax */
  const [isGenerating, setIsGenerating] = useState(false);
  const canManage = isRecommendationManager({
    role: currentUser?.role,
    currentUserId: currentUser?.id,
    caseData: caseData ?? undefined,
  });

  // eslint-disable-next-line no-restricted-syntax -- Imperative scroll to draft card position after layout
  const scrollRef = React.useRef<ScrollViewRef>(null);

  const notifyFailure = (message: string) => {
    showModal({
      title: content('common.actionFailedTitle'),
      message,
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const refreshAll = async () => {
    await refreshRecommendations();
    await refreshReviewEvents();
  };

  const handleGenerateDraft = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    const result = await callAPI('cases$generateRecommendation', {
      params: { caseId: id },
      body: { language },
    });
    setIsGenerating(false);
    if (result.status !== APIStatus.success) {
      notifyFailure(content('cases.recommendationGenerationFailedMessage'));
      return;
    }
    await refreshAll();
  };

  const clearDraftEditor = () => {
    setDraftCard({
      mode: 'create',
      overrideTargetId: null,
      text: '',
      rationale: '',
    });
  };

  const startOverride = (draft: APITypes.Cases.RecommendationDraftCard) => {
    setDraftCard({
      mode: 'override',
      overrideTargetId: draft.id,
      text: draft.text,
      rationale: draft.rationale,
    });

    scrollToCard(scrollRef.current, draftCardRef.current, contentRef.current);
  };

  const headerActions = canManage
    ? [
        {
          icon: 'sparkles-outline' as const,
          label: content('recommendations.generateDraft'),
          onPress: () => {
            void handleGenerateDraft();
          },
        },
      ]
    : [];

  return (
    <FormKeyboardRoot
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('recommendations.title')}
        showBack
        onBack={() => router.replace(`/case/${id}?refresh=1`)}
        rightActions={headerActions}
      />
      <KeyboardAwareScrollView
        bottomOffset={24}
        ref={scrollRef}
        contentContainerStyle={styles.content}
      >
        <View ref={contentRef} style={styles.contentInner}>
          <ApiStatusView
            status={recommendationsStatus}
            placeholderItemStyle={{ minHeight: 360, borderRadius: 18 }}
          >
            {isGenerating ? (
              <View
                style={[
                  styles.generatingCard,
                  { backgroundColor: colors.background.secondary },
                ]}
              >
                <ActivityIndicator color={colors.primary[500]} size="small" />
                <Text style={[styles.meta, { color: colors.text.secondary }]}>
                  {content('recommendations.generatingDraft')}
                </Text>
              </View>
            ) : null}

            <View style={isWide ? styles.wideRow : null}>
              <View style={isWide ? styles.wideMainCol : null}>
                <RecommendationsList
                  caseData={caseData}
                  startOverride={startOverride}
                  canManage={canManage}
                  recommendations={recommendations}
                  overrideTargetId={draftCard.overrideTargetId}
                  refreshAll={refreshAll}
                  clearDraftEditor={clearDraftEditor}
                  id={id}
                />
              </View>
              <View style={isWide ? styles.wideSideCol : null}>
                {canManage ? (
                  <RecommendationsManager
                    recommendations={recommendations}
                    draftCard={draftCard}
                    setDraftCard={setDraftCard}
                    id={id}
                    refreshAll={refreshAll}
                    clearDraftEditor={clearDraftEditor}
                    notifyFailure={notifyFailure}
                    reviewEvents={reviewEvents}
                    draftCardRef={draftCardRef}
                  />
                ) : (
                  <View
                    style={[
                      styles.card,
                      { backgroundColor: colors.background.secondary },
                    ]}
                  >
                    <Text
                      style={[styles.meta, { color: colors.text.secondary }]}
                    >
                      {content('recommendations.readonlyMode')}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </ApiStatusView>
        </View>
      </KeyboardAwareScrollView>
    </FormKeyboardRoot>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  contentInner: {
    width: '100%',
    maxWidth: 1240,
    alignSelf: 'center',
  },
  wideRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
    alignItems: 'flex-start',
  },
  wideMainCol: { flex: 1.35, minWidth: 0 },
  wideSideCol: { flex: 1, minWidth: 0 },
  generatingCard: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  card: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
  },
  meta: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.xs,
  },
});

export default RecommendationsScreen;
