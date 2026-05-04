import React from 'react';
import { Switch, Text, View } from 'react-native';
import Card from '@components/Card';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function ComplianceSection() {
  const { colors, isDarkMode } = useTheme();
  const { labels, state, actions } = useCaseNew();

  const switchThumbColor = isDarkMode
    ? colors.text.primary
    : colors.neutral[50];

  return (
    <View style={styles.section}>
      <SectionTitle title={labels.complianceTitle} />
      <Card
        style={[styles.card, { backgroundColor: colors.background.secondary }]}
      >
        <View
          style={[styles.row, { borderBottomColor: colors.border.default }]}
        >
          <View style={styles.textBlock}>
            <Text style={[styles.label, { color: colors.text.primary }]}>
              {labels.consentToShareLabel}
            </Text>
            <Text
              style={[styles.description, { color: colors.text.secondary }]}
            >
              {labels.consentToShareMessage}
            </Text>
          </View>
          <Switch
            value={state.consentToShare}
            onValueChange={actions.setConsentToShare}
            trackColor={{
              false: colors.neutral[400],
              true: colors.primary[500],
            }}
            thumbColor={switchThumbColor}
          />
        </View>

        <View
          style={[styles.row, { borderBottomColor: colors.border.default }]}
        >
          <View style={styles.textBlock}>
            <Text style={[styles.label, { color: colors.text.primary }]}>
              {labels.isDeidentifiedLabel}
            </Text>
            <Text
              style={[styles.description, { color: colors.text.secondary }]}
            >
              {labels.isDeidentifiedMessage}
            </Text>
          </View>
          <Switch
            value={state.isDeidentified}
            onValueChange={actions.setIsDeidentified}
            trackColor={{
              false: colors.neutral[400],
              true: colors.primary[500],
            }}
            thumbColor={switchThumbColor}
          />
        </View>

        <View style={[styles.row, styles.rowLast]}>
          <View style={styles.textBlock}>
            <Text style={[styles.label, { color: colors.text.primary }]}>
              {labels.legalHoldLabel}
            </Text>
            <Text
              style={[styles.description, { color: colors.text.secondary }]}
            >
              {labels.legalHoldMessage}
            </Text>
          </View>
          <Switch
            value={state.legalHold}
            onValueChange={actions.setLegalHold}
            trackColor={{ false: colors.neutral[400], true: colors.warning }}
            thumbColor={switchThumbColor}
          />
        </View>
      </Card>
    </View>
  );
}

export default ComplianceSection;
