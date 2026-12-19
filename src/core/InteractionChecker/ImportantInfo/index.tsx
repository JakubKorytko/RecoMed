import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ImportantInfoProps } from './types';

function ImportantInfo({ results, containerStyle }: ImportantInfoProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const warnings = contentGroup('interactionChecker.warnings');

  const rows = [
    {
      title: content('interactionChecker.howToUse.title'),
      message: content('interactionChecker.howToUse.message'),
    },
    {
      title: content('interactionChecker.disclaimer.title'),
      message: content('interactionChecker.disclaimer.message'),
    },
  ];

  if (results?.notice) {
    rows.push({
      title: content('interactionChecker.quickCheck.title'),
      message: results.notice,
    });
  }

  if (results?.missingInteractionData.length) {
    rows.push({
      title: content('interactionChecker.missingData.title'),
      message: content(
        'interactionChecker.missingData.message',
        results.missingInteractionData.join(', '),
      ),
    });
  }

  if (results?.nonInteractionWarnings.length) {
    rows.push({ title: warnings.title, message: warnings.message });
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          borderColor: withAlpha(colors.primary[500], 'medium'),
        },
        containerStyle,
      ]}
    >
      <View style={styles.header}>
        <Ionicons
          name="information-circle"
          size={20}
          color={colors.primary[500]}
        />
        <Text style={[styles.heading, { color: colors.text.primary }]}>
          {content('interactionChecker.importantInfo')}
        </Text>
      </View>
      {rows.map((row) => (
        <View
          key={row.title}
          style={[
            styles.row,
            { borderTopColor: withAlpha(colors.primary[500], 'medium') },
          ]}
        >
          <Text style={[styles.title, { color: colors.text.primary }]}>
            {row.title}
          </Text>
          <Text style={[styles.message, { color: colors.text.secondary }]}>
            {row.message}
          </Text>
        </View>
      ))}
    </View>
  );
}

export default ImportantInfo;
