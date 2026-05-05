import { ScrollView, Text, TextInput, View } from 'react-native';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import Button from '@components/Button';
import styles from './styles';
import type { RecommendationsManagerProps } from './types';

function RecommendationsManager({
  recommendations,
  draftCard,
  setDraftCard,
  id,
  refreshAll,
  clearDraftEditor,
  notifyFailure,
  reviewEvents,
  setDraftCardY,
}: RecommendationsManagerProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const setNewDraftRationale = (rationale: string) => {
    setDraftCard({ ...draftCard, rationale });
  };

  const setNewDraftText = (text: string) => {
    setDraftCard({ ...draftCard, text });
  };

  const submitOverride = async () => {
    if (!draftCard.overrideTargetId || !draftCard.text.trim()) return;
    const current = recommendations.find(
      (item) => item.id === draftCard.overrideTargetId,
    );
    if (
      current &&
      current.text.trim() === draftCard.text.trim() &&
      (current.rationale || '').trim() === draftCard.rationale.trim()
    ) {
      notifyFailure('Override must include at least one meaningful change.');
      return;
    }
    const result = await callAPI('cases$overrideRecommendation', {
      params: { caseId: id },
      body: {
        recommendationId: draftCard.overrideTargetId,
        text: draftCard.text.trim(),
        rationale:
          draftCard.rationale.trim() ||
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

  const handleCreateDoctorDraft = async () => {
    if (!draftCard.text.trim()) return;
    const result = await callAPI('cases$createRecommendation', {
      params: { caseId: id },
      body: {
        text: draftCard.text.trim(),
        rationale: draftCard.rationale.trim(),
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

  return (
    <>
      <View
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
        onLayout={(event) => setDraftCardY(event.nativeEvent.layout.y)}
      >
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {draftCard.mode === 'override'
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
          value={draftCard.text}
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
          value={draftCard.rationale}
          onChangeText={setNewDraftRationale}
          multiline
        />
        <Button
          title={draftCard.mode === 'override' ? 'Override' : 'Save Draft'}
          onPress={() => {
            if (draftCard.mode === 'override') {
              void submitOverride();
              return;
            }
            void handleCreateDoctorDraft();
          }}
          variant="primary"
          size="md"
          fullWidth
        />
        {draftCard.mode === 'override' ? (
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
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          Review Events
        </Text>
        <ScrollView
          style={styles.sectionList}
          nestedScrollEnabled
          showsVerticalScrollIndicator
        >
          {reviewEvents.map((event) => (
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
  );
}

export default RecommendationsManager;
