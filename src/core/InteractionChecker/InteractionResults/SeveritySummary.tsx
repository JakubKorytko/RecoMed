import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { InteractionResultsProps } from './types';

function SeveritySummary({
  interactions,
}: Pick<InteractionResultsProps, 'interactions'>) {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const severity = contentGroup('interactionChecker.severity');
  const uncertain = interactions.filter(
    (i) => i.severity === 'uncertain',
  ).length;

  return (
    <Card style={styles.summaryCard}>
      <View style={styles.summaryRow}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryCount, { color: colors.error }]}>
            {interactions.filter((i) => i.severity === 'severe').length}
          </Text>
          <Text style={[styles.summaryLabel, { color: colors.text.tertiary }]}>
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
          <Text style={[styles.summaryLabel, { color: colors.text.tertiary }]}>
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
          <Text style={[styles.summaryLabel, { color: colors.text.tertiary }]}>
            {severity.mild}
          </Text>
        </View>
        {uncertain > 0 && (
          <>
            <View
              style={[
                styles.summaryDivider,
                { backgroundColor: colors.border.default },
              ]}
            />
            <View style={styles.summaryItem}>
              <Text
                style={[styles.summaryCount, { color: colors.text.secondary }]}
              >
                {uncertain}
              </Text>
              <Text
                style={[styles.summaryLabel, { color: colors.text.tertiary }]}
              >
                {severity.uncertain}
              </Text>
            </View>
          </>
        )}
      </View>
    </Card>
  );
}

export default SeveritySummary;
