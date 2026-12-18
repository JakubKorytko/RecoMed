import { View, Text, ActivityIndicator } from 'react-native';
import { useAPI, APIStatus } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { RecommendationEvidenceSectionProps } from './types';

function RecommendationEvidenceSection({
  caseId,
  draftId,
}: RecommendationEvidenceSectionProps) {
  const { content, contentGroup } = useContent();
  const { colors } = useTheme();
  const { value: item, status } = useAPI('cases$getRecommendationById', {
    caseId: caseId.toString(),
    draftId: draftId.toString(),
    weak: true,
  });

  if (status === APIStatus.loading || status === APIStatus.idle) {
    return (
      <View style={styles.evidenceLoading}>
        <ActivityIndicator size="small" color={colors.primary[500]} />
      </View>
    );
  }

  if (!item) {
    return null;
  }

  const groundingContext = Array.isArray(item.groundingContext)
    ? item.groundingContext
    : [];
  const citations = Array.isArray(item.citations) ? item.citations : [];
  const { modelMeta, provenance } = item;
  const sourceTypes = contentGroup('cases.sourceTypes');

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
    const typeLabel =
      sourceType in sourceTypes
        ? sourceTypes[sourceType as keyof typeof sourceTypes]
        : sourceType || 'Source';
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
    <>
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
                        borderColor: withAlpha(colors.primary[500], 'strong'),
                        backgroundColor: withAlpha(
                          colors.primary[500],
                          'subtle',
                        ),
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
    </>
  );
}

export default RecommendationEvidenceSection;
