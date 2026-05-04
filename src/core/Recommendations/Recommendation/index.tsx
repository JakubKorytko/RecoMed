import { View, Text } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import {
  isApprovalBlockedByWarning,
  isRecommendationApprover,
} from '#app/CaseDetail/recommendationAccess';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { RecommendationProps } from '#app/Recommendations/Recommendation/types';

function Recommendation({
  item,
  caseData,
  handleApprove,
  handleDeleteRecommendation,
  startOverride,
  canManage,
}: RecommendationProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const { currentUser } = useDataBank();

  const canApprove = isRecommendationApprover({
    role: currentUser?.role,
    currentUserId: currentUser?.id,
    caseData: caseData ?? undefined,
  });
  const isAdmin = currentUser?.role === 'admin';

  const approvalBlockedByWarning = isApprovalBlockedByWarning(
    item.warningState,
  );
  const groundingContext = Array.isArray(item.groundingContext)
    ? item.groundingContext
    : [];
  const citations = Array.isArray(item.citations) ? item.citations : [];
  const modelMeta =
    item.modelMeta && typeof item.modelMeta === 'object' ? item.modelMeta : {};
  const provenance =
    item.provenance && typeof item.provenance === 'object'
      ? item.provenance
      : {};
  const sourceTypes = contentGroup('cases.sourceTypes') as Record<
    string,
    string
  >;

  const formatMetaValue = (value: unknown) => {
    if (typeof value === 'string' || typeof value === 'number') {
      return String(value);
    }
    if (typeof value === 'boolean') {
      return value ? 'true' : 'false';
    }
    return '';
  };

  const modelMetaLines = [
    modelMeta.provider
      ? `provider: ${formatMetaValue(modelMeta.provider)}`
      : '',
    modelMeta.model ? `model: ${formatMetaValue(modelMeta.model)}` : '',
    modelMeta.version ? `version: ${formatMetaValue(modelMeta.version)}` : '',
    modelMeta.prompt_version
      ? `prompt: ${formatMetaValue(modelMeta.prompt_version)}`
      : '',
    modelMeta.latency_ms
      ? `latency: ${formatMetaValue(modelMeta.latency_ms)}ms`
      : '',
  ].filter(Boolean);
  const provenanceLines = [
    provenance.grounding_context_count !== undefined
      ? `grounding_context_count: ${formatMetaValue(
          provenance.grounding_context_count,
        )}`
      : '',
  ].filter(Boolean);

  const renderGroundingSource = (
    source: NonNullable<typeof groundingContext>[number],
    index: number,
  ) => {
    const sourceType = String(source.sourceType || '').toLowerCase();
    const typeLabel = sourceTypes[sourceType] || sourceType || 'Source';
    const sourceQuality = source.evidenceQuality
      ? ` • ${String(source.evidenceQuality)}`
      : '';
    const timestamp = source.sourceTimestamp
      ? ` • ${String(source.sourceTimestamp)}`
      : '';

    return (
      <View
        key={`${source.sourceType}-${source.sourceId}-${index}`}
        style={[
          styles.evidenceCard,
          {
            borderColor: colors.border.default,
            backgroundColor: colors.background.primary,
          },
        ]}
      >
        <Text style={[styles.evidenceMeta, { color: colors.text.tertiary }]}>
          {`${typeLabel}${sourceQuality}${timestamp}`}
        </Text>
        <Text style={[styles.evidenceTitle, { color: colors.text.primary }]}>
          {source.title}
        </Text>
        {source.snippet ? (
          <Text
            style={[styles.evidenceSnippet, { color: colors.text.secondary }]}
          >
            {source.snippet}
          </Text>
        ) : null}
      </View>
    );
  };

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

      {groundingContext.length > 0 || citations.length > 0 ? (
        <View
          style={[
            styles.evidenceSection,
            {
              borderColor: colors.border.default,
              backgroundColor: colors.background.primary,
            },
          ]}
        >
          <Text
            style={[
              styles.evidenceSectionTitle,
              { color: colors.text.primary },
            ]}
          >
            {content('cases.groundedEvidenceTitle')}
          </Text>
          <Text
            style={[
              styles.evidenceSectionSubtitle,
              { color: colors.text.secondary },
            ]}
          >
            {content('cases.groundedEvidenceSubtitle')}
          </Text>

          {groundingContext.length > 0 ? (
            <View style={styles.evidenceList}>
              {groundingContext.slice(0, 3).map(renderGroundingSource)}
            </View>
          ) : null}

          {citations.length > 0 ? (
            <View style={styles.citationSection}>
              <Text
                style={[styles.sectionLabel, { color: colors.text.tertiary }]}
              >
                {content('cases.citationsTitle')}
              </Text>
              <View style={styles.citationRow}>
                {citations.slice(0, 5).map((citation, index) => (
                  <View
                    key={`${citation}-${index}`}
                    style={[
                      styles.citationChip,
                      {
                        borderColor: colors.primary[500] + '30',
                        backgroundColor: colors.primary[500] + '10',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.citationText,
                        { color: colors.primary[500] },
                      ]}
                    >
                      {citation}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {modelMetaLines.length > 0 || provenanceLines.length > 0 ? (
            <View style={styles.provenanceBlock}>
              <Text
                style={[styles.sectionLabel, { color: colors.text.tertiary }]}
              >
                {content('cases.provenanceTitle')}
              </Text>
              {modelMetaLines.length > 0 ? (
                <Text
                  style={[
                    styles.provenanceText,
                    { color: colors.text.secondary },
                  ]}
                >
                  {`${content('cases.modelMetaTitle')}: ${modelMetaLines.join(' • ')}`}
                </Text>
              ) : null}
              {provenanceLines.length > 0 ? (
                <Text
                  style={[
                    styles.provenanceText,
                    { color: colors.text.secondary },
                  ]}
                >
                  {provenanceLines.join(' • ')}
                </Text>
              ) : null}
            </View>
          ) : null}
        </View>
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
}

export default Recommendation;
