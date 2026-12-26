import React from 'react';
import { Text, View } from 'react-native';
import FieldError from '@components/FieldError';
import Switch from '@components/Switch';
import { useTheme } from '@src/context/ThemeContext';
import { useDataBank } from '@src/context/DataBankContext';
import FieldAnchor from '#app/CaseNew/FieldAnchor';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function ComplianceSection() {
  const { colors, isDarkMode } = useTheme();
  const { labels, state, errors, actions, savedLegalHold } = useCaseNew();
  const { currentUser } = useDataBank();
  const holdLocked = savedLegalHold && currentUser?.role !== 'admin';

  const switchThumbColor = isDarkMode
    ? colors.text.primary
    : colors.neutral[50];

  return (
    <View>
      <View style={[styles.row, { borderBottomColor: colors.border.default }]}>
        <View style={styles.textBlock}>
          <Text style={[styles.label, { color: colors.text.primary }]}>
            {labels.consentToShareLabel}
          </Text>
          <Text style={[styles.description, { color: colors.text.secondary }]}>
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

      <FieldAnchor field="isDeidentified" effect="flash">
        <View
          style={[styles.row, { borderBottomColor: colors.border.default }]}
        >
          <View style={styles.textBlock}>
            <Text style={[styles.label, { color: colors.text.primary }]}>
              {labels.isDeidentifiedLabel} *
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
        {errors.isDeidentified ? (
          <FieldError message={errors.isDeidentified} style={styles.error} />
        ) : null}
      </FieldAnchor>

      <View style={[styles.row, styles.rowLast]}>
        <View style={styles.textBlock}>
          <Text style={[styles.label, { color: colors.text.primary }]}>
            {labels.legalHoldLabel}
          </Text>
          <Text style={[styles.description, { color: colors.text.secondary }]}>
            {labels.legalHoldMessage}
          </Text>
        </View>
        <Switch
          value={state.legalHold}
          disabled={holdLocked}
          onValueChange={actions.setLegalHold}
          trackColor={{ false: colors.neutral[400], true: colors.warning }}
          thumbColor={switchThumbColor}
        />
      </View>
    </View>
  );
}

export default ComplianceSection;
