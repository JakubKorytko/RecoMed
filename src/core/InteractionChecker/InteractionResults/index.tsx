import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Badge from '@components/Badge';
import Card from '@components/Card';
import InfoBanner from '@components/InfoBanner';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import refs from '@src/refs';
import styles from './styles';
import type { APITypes } from '@api';
import type { InteractionResultsProps } from './types';

function InteractionResults({
  interactions,
  nonInteractionWarnings,
}: InteractionResultsProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const severity = contentGroup('interactionChecker.severity');
  const warningContent = contentGroup('interactionChecker.warnings');

  const getSeverityColor = (severity: APITypes.Drugs.DrugSeverity) => {
    switch (severity) {
      case refs.drug.severity.severe:
        return colors.error;
      case refs.drug.severity.moderate:
        return colors.warning;
      default:
        return colors.info;
    }
  };

  return (
    <View style={styles.section}>
      <SectionTitle title={content('interactionChecker.results')} />

      {interactions.length === 0 ? (
        <InfoBanner
          variant="success"
          title={content('interactionChecker.noInteractionsFound.title')}
          message={content('interactionChecker.noInteractionsFound.message')}
          icon="checkmark-circle"
        />
      ) : (
        <Card style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryCount, { color: colors.error }]}>
                {interactions.filter((i) => i.severity === 'severe').length}
              </Text>
              <Text
                style={[styles.summaryLabel, { color: colors.text.tertiary }]}
              >
                {severity.severe}
              </Text>
            </View>
            <View
              style={[
                styles.summaryDivider,
                { backgroundColor: colors.border.default },
              ]}
            />
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryCount, { color: colors.warning }]}>
                {interactions.filter((i) => i.severity === 'moderate').length}
              </Text>
              <Text
                style={[styles.summaryLabel, { color: colors.text.tertiary }]}
              >
                {severity.moderate}
              </Text>
            </View>
            <View
              style={[
                styles.summaryDivider,
                { backgroundColor: colors.border.default },
              ]}
            />
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryCount, { color: colors.info }]}>
                {interactions.filter((i) => i.severity === 'mild').length}
              </Text>
              <Text
                style={[styles.summaryLabel, { color: colors.text.tertiary }]}
              >
                {severity.mild}
              </Text>
            </View>
          </View>
        </Card>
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
              label={interaction.severity.toUpperCase()}
              variant={(() => {
                if (interaction.severity === 'severe') return 'error';
                if (interaction.severity === 'moderate') return 'warning';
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
              { backgroundColor: colors.background.tertiary },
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
          <SectionTitle
            title={warningContent.title}
            containerStyle={{
              marginTop: 10,
            }}
          />
          <InfoBanner
            variant="warning"
            title={warningContent.title}
            message={warningContent.message}
            icon="warning-outline"
            containerStyle={styles.warningNotice}
          />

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
                  label={warning.severity.toUpperCase()}
                  variant={(() => {
                    if (warning.severity === 'severe') return 'error';
                    if (warning.severity === 'moderate') return 'warning';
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
                  { backgroundColor: colors.background.tertiary },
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
    </View>
  );
}

export default InteractionResults;
