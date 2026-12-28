import { Text, View } from 'react-native';
import React from 'react';
import FormField from '@components/FormField';
import ScrollView from '@components/ScrollView';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI, APISessionCache } from '@api';
import Button from '@components/Button';
import { formatDateAndTime } from '@src/utils/formatters';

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
  draftCardRef,
}: RecommendationsManagerProps) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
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
      notifyFailure(
        content('recommendations.overrideMustIncludeAtLeastOneChange'),
      );
      return;
    }
    const result = await callAPI('cases$overrideRecommendation', {
      params: { caseId: id },
      body: {
        recommendationId: draftCard.overrideTargetId,
        text: draftCard.text.trim(),
        rationale:
          draftCard.rationale.trim() ||
          content('recommendations.doctorOverride'),
        confidence: 1,
        citations: ['doctor-override-note'],
      },
    });
    if (result.status !== APIStatus.success) {
      notifyFailure(content('cases.workflowUpdateFailedMessage'));
      return;
    }
    APISessionCache.invalidateCaseData(id);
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
    APISessionCache.invalidateCaseData(id);
    clearDraftEditor();
    await refreshAll();
  };

  return (
    <>
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
        ref={draftCardRef}
      >
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {draftCard.mode === 'override'
            ? content('recommendations.overrideSelectedRecommendation')
            : content('recommendations.createDoctorDraft')}
        </Text>
        <FormField
          label={content('recommendations.draftRecommendationText')}
          value={draftCard.text}
          onChangeText={setNewDraftText}
          multiline
          numberOfLines={3}
        />
        <FormField
          label={content('recommendations.rationale')}
          value={draftCard.rationale}
          onChangeText={setNewDraftRationale}
          multiline
          numberOfLines={3}
        />
        <View style={styles.buttonRow}>
          <Button
            title={
              draftCard.mode === 'override'
                ? content('common.override')
                : content('recommendations.saveDraft')
            }
            onPress={() => {
              if (draftCard.mode === 'override') {
                void submitOverride();
                return;
              }
              void handleCreateDoctorDraft();
            }}
            variant="primary"
            size="md"
            disabled={!draftCard.text.trim()}
          />
          {draftCard.mode === 'override' ? (
            <Button
              title={content('common.cancel')}
              onPress={clearDraftEditor}
              variant="outline"
              size="md"
            />
          ) : null}
        </View>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {content('recommendations.reviewEvents')}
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
              {`${content(`recommendations.reviewActions.${event.action}`)} - ${event.actor?.name ?? content('common.unknown')} - ${formatDateAndTime(event.createdAt, 'date', locale)}`}
            </Text>
          ))}
        </ScrollView>
      </View>
    </>
  );
}

export default RecommendationsManager;
