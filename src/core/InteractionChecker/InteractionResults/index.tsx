import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Badge from '@components/Badge';
import Card from '@components/Card';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import refs from '@src/refs';
import { GeneralKnowledgeCard, NoInteractionsBanner } from './Notices';
import SeveritySummary from './SeveritySummary';
import styles from './styles';
import type { APITypes } from '@api';
import type { InteractionResultsProps } from './types';

function InteractionResults({
  interactions,
  nonInteractionWarnings,
  generalKnowledge,
  missingInteractionData,
}: InteractionResultsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const getSeverityColor = (severity: APITypes.Drugs.DrugSeverity) => {
    switch (severity) {
      case refs.drug.severity.severe:
        return colors.error;
      case refs.drug.severity.moderate:
        return colors.warning;
      case refs.drug.severity.uncertain:
        return colors.text.secondary;
      default:
        return colors.info;
    }
  };

  return (
    <View style={styles.section}>
      <SectionTitle title={content('interactionChecker.results')} />

      {interactions.length === 0 && missingInteractionData.length === 0 && (
        <NoInteractionsBanner />
      )}

      {interactions.length > 0 && (
        <SeveritySummary interactions={interactions} />
      )}

      {interactions.map((interaction, index) => (
        <Card key={index} style={styles.interactionCard}>
          <View style={styles.interactionHeader}>
            <View style={styles.interactionDrugs}>
              <Text
                style={[
                  styles.interactionDrugName,
                  { color: colors.text.primary },
                ]}
              >
                {interaction.drug1.name}
              </Text>
              <Ionicons
                name="swap-horizontal"
                size={16}
                color={colors.neutral[400]}
              />
              <Text
                style={[
                  styles.interactionDrugName,
                  { color: colors.text.primary },
                ]}
              >
                {interaction.drug2.name}
              </Text>
            </View>
            <Badge
              label={content(
                `interactionChecker.severity.${interaction.severity}`,
              ).toUpperCase()}
              variant={(() => {
                if (interaction.severity === 'severe') return 'error';
                if (interaction.severity === 'moderate') return 'warning';
                if (interaction.severity === 'uncertain') return 'neutral';
                return 'info';
              })()}
              size="sm"
            />
          </View>
          <Text
            style={[
              styles.interactionDescription,
              { color: colors.text.secondary },
            ]}
          >
            {interaction.description}
          </Text>
          <View
            style={[
              styles.recommendationBox,
              { borderTopColor: colors.border.default },
            ]}
          >
            <Ionicons
              name="bulb-outline"
              size={16}
              color={getSeverityColor(interaction.severity)}
            />
            <Text
              style={[
                styles.recommendationText,
                { color: colors.text.secondary },
              ]}
            >
              {interaction.recommendation}
            </Text>
          </View>
        </Card>
      ))}

      {nonInteractionWarnings.length > 0 && (
        <>
          {nonInteractionWarnings.map((warning, index) => (
            <Card
              key={`${warning.drug.name}-${warning.title}-${index}`}
              style={styles.warningCard}
            >
              <View style={styles.warningHeader}>
                <View style={styles.warningDrug}>
                  <Text
                    style={[
                      styles.warningDrugName,
                      { color: colors.text.primary },
                    ]}
                  >
                    {warning.drug.name}
                  </Text>
                </View>
                <Badge
                  label={content(
                    `interactionChecker.severity.${warning.severity}`,
                  ).toUpperCase()}
                  variant={(() => {
                    if (warning.severity === 'severe') return 'error';
                    if (warning.severity === 'moderate') return 'warning';
                    if (warning.severity === 'uncertain') return 'neutral';
                    return 'info';
                  })()}
                  size="sm"
                />
              </View>
              <Text
                style={[styles.warningTitle, { color: colors.text.primary }]}
              >
                {warning.title}
              </Text>
              <Text
                style={[
                  styles.warningDescription,
                  { color: colors.text.secondary },
                ]}
              >
                {warning.description}
              </Text>
              <View
                style={[
                  styles.recommendationBox,
                  { borderTopColor: colors.border.default },
                ]}
              >
                <Ionicons
                  name="alert-circle-outline"
                  size={16}
                  color={getSeverityColor(warning.severity)}
                />
                <Text
                  style={[
                    styles.recommendationText,
                    { color: colors.text.secondary },
                  ]}
                >
                  {warning.recommendation}
                </Text>
              </View>
            </Card>
          ))}
        </>
      )}

      <GeneralKnowledgeCard notes={generalKnowledge} />
    </View>
  );
}

export default InteractionResults;
