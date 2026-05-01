import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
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
import {
  isRecommendationApprover,
  isRecommendationManager,
  isApprovalBlockedByWarning,
} from '#app/CaseDetail/recommendationAccess';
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
  const canApprove = isRecommendationApprover({
    role: currentUser?.role,
    currentUserId: currentUser?.id,
    caseData: caseData ?? undefined,
  });
  const isAdmin = currentUser?.role === 'admin';
  const scrollRef = React.useRef<ScrollView>(null);

  const pendingAIDrafts = useMemo(
    () =>
      (recommendations ?? []).filter(
        (item) =>
          item.createdBy === 'ai' && !item.isFinal && !item.hasOverrides,
      ),
    [recommendations],
  );
  const pendingDoctorDrafts = useMemo(
    () =>
      (recommendations ?? []).filter(
        (item) =>
          item.createdBy === 'doctor' && !item.isFinal && !item.hasOverrides,
      ),
    [recommendations],
  );
  const finalDrafts = useMemo(
    () =>
      (recommendations ?? []).filter(
        (item) => item.isFinal && !item.hasOverrides,
      ),
    [recommendations],
  );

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
    const alreadyFinal = (recommendations ?? []).some(
      (item) => item.id === recommendationId && item.isFinal,
    );
    if (alreadyFinal) {
      notifyFailure('This recommendation is already approved as final.');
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

  const renderRecommendation = (item: APITypes.Cases.RecommendationDraft) => {
    const approvalBlockedByWarning = isApprovalBlockedByWarning(
      item.warningState,
    );
    return (
      <View
        key={item.id}
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
      >
        <Text style={[styles.body, { color: colors.text.primary }]}>
          {item.text}
        </Text>
        {item.isFinal ? (
          <Text style={[styles.finalBadge, { color: colors.success }]}>
            Final recommendation
          </Text>
        ) : null}
        <Text style={[styles.meta, { color: colors.text.secondary }]}>
          {content('cases.confidenceLabel', {
            confidence: Math.round(item.confidence * 100),
          })}
        </Text>
        <Text style={[styles.meta, { color: colors.text.secondary }]}>
          {content(`cases.warningStates.${item.warningState}`)}
        </Text>
        {item.rationale ? (
          <Text style={[styles.meta, { color: colors.text.secondary }]}>
            {item.rationale}
          </Text>
        ) : null}
        {!item.isFinal ? (
          <View style={styles.row}>
            {canApprove ? (
              <Button
                title={content('cases.approveRecommendation')}
                onPress={() => {
                  void handleApprove(item.id);
                }}
                variant="primary"
                size="md"
                disabled={!isAdmin && approvalBlockedByWarning}
                style={styles.actionButton}
              />
            ) : null}
            {canManage ? (
              <>
                <Button
                  title="Override"
                  onPress={() => {
                    startOverride(item);
                  }}
                  variant="outline"
                  size="md"
                  style={styles.actionButton}
                />
                <Button
                  title="Delete"
                  onPress={() => {
                    void handleDeleteRecommendation(item.id);
                  }}
                  variant="outline"
                  size="md"
                  style={styles.actionButton}
                />
              </>
            ) : null}
          </View>
        ) : null}
        {canApprove && approvalBlockedByWarning && !isAdmin ? (
          <Text style={[styles.meta, { color: colors.error }]}>
            Approval is blocked by warning state. Use override or escalation.
          </Text>
        ) : null}
      </View>
    );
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

            <View style={styles.section}>
              <Text
                style={[styles.sectionTitle, { color: colors.text.primary }]}
              >
                {content('cases.finalRecommendations')}
              </Text>
              {finalDrafts.length > 0 ? (
                finalDrafts.map(renderRecommendation)
              ) : (
                <Text style={[styles.meta, { color: colors.text.secondary }]}>
                  No final recommendations yet.
                </Text>
              )}
            </View>

            <View style={styles.section}>
              <Text
                style={[styles.sectionTitle, { color: colors.text.primary }]}
              >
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
                  No AI drafts yet.
                </Text>
              )}
            </View>

            <View style={styles.section}>
              <Text
                style={[styles.sectionTitle, { color: colors.text.primary }]}
              >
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
                  No doctor drafts yet.
                </Text>
              )}
            </View>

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
  section: {
    marginBottom: Sizes.spacing.lg,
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
  body: {
    ...Typography.body.lg,
    marginBottom: Sizes.spacing.xs,
  },
  meta: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.xs,
  },
  finalBadge: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.xs,
  },
  row: {
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  actionButton: {
    width: '100%',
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
