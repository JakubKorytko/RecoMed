import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, callAPI, useAPI } from '@api';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { isRecommendationManager } from '#app/CaseDetail/recommendationAccess';
import RecommendationsList from '#app/Recommendations/RecommendationsList';
import type { APITypes } from '@api';

type URLParams = { id: string };

function RecommendationsScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();
  const { currentUser } = useDataBank();
  const { value: caseData } = useAPI('cases$getCaseById', {
    caseId: id,
  });
  const {
    value: recommendations,
    status: recommendationsStatus,
    refresh: refreshRecommendations,
  } = useAPI('cases$getRecommendations', { caseId: id });
  const { value: reviewEvents, refresh: refreshReviewEvents } = useAPI(
    'cases$getRecommendationEvents',
    { caseId: id },
  );
  const [newDraftText, setNewDraftText] = useState('');
  const [newDraftRationale, setNewDraftRationale] = useState('');
  const [editorMode, setEditorMode] = useState<'create' | 'override'>('create');
  const [overrideTargetId, setOverrideTargetId] = useState<number | null>(null);
  const [draftCardY, setDraftCardY] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const canManage = isRecommendationManager({
    role: currentUser?.role,
    currentUserId: currentUser?.id,
    caseData: caseData ?? undefined,
  });

  const scrollRef = React.useRef<ScrollView>(null);

  const notifyFailure = (message: string) => {
    showModal({
      title: content('common.reportFailedTitle'),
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
      body: undefined,
    });
    setIsGenerating(false);
    if (result.status !== APIStatus.success) {
      notifyFailure(content('cases.recommendationApprovalFailedMessage'));
      return;
    }
    await refreshAll();
  };

  const handleCreateDoctorDraft = async () => {
    if (!newDraftText.trim()) return;
    const result = await callAPI('cases$createRecommendation', {
      params: { caseId: id },
      body: {
        text: newDraftText.trim(),
        rationale: newDraftRationale.trim(),
        confidence: 0.8,
        citations: [],
        modelMeta: { source: 'manual-doctor' },
        sourceTimestamps: [],
        createdBy: 'doctor',
      },
    });
    if (result.status !== APIStatus.success) {
      notifyFailure(content('cases.workflowUpdateFailedMessage'));
      return;
    }
    setNewDraftText('');
    setNewDraftRationale('');
    await refreshAll();
  };

  const clearDraftEditor = () => {
    setEditorMode('create');
    setOverrideTargetId(null);
    setNewDraftText('');
    setNewDraftRationale('');
  };

  const startOverride = (draft: APITypes.Cases.RecommendationDraft) => {
    setEditorMode('override');
    setOverrideTargetId(draft.id);
    setNewDraftText(draft.text ?? '');
    setNewDraftRationale(draft.rationale ?? '');
    scrollRef.current?.scrollTo({
      y: Math.max(draftCardY - Sizes.spacing.lg, 0),
      animated: true,
    });
  };

  const submitOverride = async () => {
    if (!overrideTargetId || !newDraftText.trim()) return;
    const current = (recommendations ?? []).find(
      (item) => item.id === overrideTargetId,
    );
    if (
      current &&
      current.text.trim() === newDraftText.trim() &&
      (current.rationale || '').trim() === newDraftRationale.trim()
    ) {
      notifyFailure('Override must include at least one meaningful change.');
      return;
    }
    const result = await callAPI('cases$overrideRecommendation', {
      params: { caseId: id },
      body: {
        recommendationId: overrideTargetId,
        text: newDraftText.trim(),
        rationale:
          newDraftRationale.trim() ||
          'Doctor override from recommendation review screen',
        confidence: 1,
        citations: ['doctor-override-note'],
      },
    });
    if (result.status !== APIStatus.success) {
      notifyFailure(content('cases.workflowUpdateFailedMessage'));
      return;
    }
    clearDraftEditor();
    await refreshAll();
  };

  const headerActions = canManage
    ? [
        {
          icon: 'sparkles-outline' as const,
          onPress: () => {
            void handleGenerateDraft();
          },
        },
      ]
    : [];

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title="Recommendations"
        showBack
        onBack={() => router.replace(`/case/${id}?refresh=1` as never)}
        rightActions={headerActions}
      />
      <ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
        <View style={styles.contentInner}>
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
                  Generating recommendation draft...
                </Text>
              </View>
            ) : null}

            <RecommendationsList
              caseData={caseData}
              startOverride={startOverride}
              canManage={canManage}
              recommendations={recommendations}
              overrideTargetId={overrideTargetId}
              refreshAll={refreshAll}
              clearDraftEditor={clearDraftEditor}
              id={id}
            />

            {canManage ? (
              <>
                <View
                  style={[
                    styles.card,
                    { backgroundColor: colors.background.secondary },
                  ]}
                  onLayout={(event) =>
                    setDraftCardY(event.nativeEvent.layout.y)
                  }
                >
                  <Text
                    style={[
                      styles.sectionTitle,
                      { color: colors.text.primary },
                    ]}
                  >
                    {editorMode === 'override'
                      ? 'Override Selected Recommendation'
                      : 'Create Doctor Draft'}
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        borderColor: colors.border.default,
                        color: colors.text.primary,
                      },
                    ]}
                    placeholder="Draft recommendation text"
                    placeholderTextColor={colors.text.secondary}
                    value={newDraftText}
                    onChangeText={setNewDraftText}
                    multiline
                  />
                  <TextInput
                    style={[
                      styles.input,
                      {
                        borderColor: colors.border.default,
                        color: colors.text.primary,
                      },
                    ]}
                    placeholder="Rationale (optional)"
                    placeholderTextColor={colors.text.secondary}
                    value={newDraftRationale}
                    onChangeText={setNewDraftRationale}
                    multiline
                  />
                  <Button
                    title={
                      editorMode === 'override' ? 'Override' : 'Save Draft'
                    }
                    onPress={() => {
                      if (editorMode === 'override') {
                        void submitOverride();
                        return;
                      }
                      void handleCreateDoctorDraft();
                    }}
                    variant="primary"
                    size="md"
                    fullWidth
                  />
                  {editorMode === 'override' ? (
                    <Button
                      title="Cancel"
                      onPress={clearDraftEditor}
                      variant="outline"
                      size="md"
                      fullWidth
                      style={styles.cancelButton}
                    />
                  ) : null}
                </View>

                <View
                  style={[
                    styles.card,
                    { backgroundColor: colors.background.secondary },
                  ]}
                >
                  <Text
                    style={[
                      styles.sectionTitle,
                      { color: colors.text.primary },
                    ]}
                  >
                    Review Events
                  </Text>
                  <ScrollView
                    style={styles.sectionList}
                    nestedScrollEnabled
                    showsVerticalScrollIndicator
                  >
                    {(reviewEvents ?? []).map((event) => (
                      <Text
                        key={event.id}
                        style={[styles.meta, { color: colors.text.secondary }]}
                      >
                        {event.action} - {event.actor?.name ?? 'Unknown'} -{' '}
                        {new Date(event.createdAt).toLocaleString()}
                      </Text>
                    ))}
                  </ScrollView>
                </View>
              </>
            ) : (
              <View
                style={[
                  styles.card,
                  { backgroundColor: colors.background.secondary },
                ]}
              >
                <Text style={[styles.meta, { color: colors.text.secondary }]}>
                  Read-only mode for your current role.
                </Text>
              </View>
            )}
          </ApiStatusView>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    maxWidth: 860,
    alignSelf: 'center',
  },
  sectionList: {
    maxHeight: 420,
  },
  generatingCard: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  sectionTitle: {
    ...Typography.title.lg,
    marginBottom: Sizes.spacing.sm,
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
  cancelButton: {
    marginTop: Sizes.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.md,
    minHeight: 72,
    marginBottom: Sizes.spacing.sm,
    textAlignVertical: 'top',
    ...Typography.body.md,
  },
});

export default RecommendationsScreen;
