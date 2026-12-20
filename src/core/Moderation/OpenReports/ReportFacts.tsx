import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ReportFactsProps } from './types';

function ReportFacts({ report }: ReportFactsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const snapshot = report.targetSnapshot.content;
  const meta = [
    content('moderation.reportReason', report.reason),
    content(
      'moderation.author',
      report.targetAuthorName || content('common.unknown'),
    ),
    report.targetUrl ? content('moderation.reference', report.targetUrl) : null,
  ].filter(Boolean);

  return (
    <View
      style={[
        styles.facts,
        {
          backgroundColor: colors.background.primary,
          borderColor: colors.border.default,
        },
      ]}
    >
      {meta.map((line) => (
        <Text
          key={line}
          style={[styles.cardMeta, { color: colors.text.secondary }]}
        >
          {line}
        </Text>
      ))}
      {typeof snapshot === 'string' ? (
        <Text
          style={[
            styles.snapshot,
            {
              color: colors.text.primary,
              borderLeftColor: colors.primary[500],
              backgroundColor: withAlpha(colors.primary[500], 'subtle'),
            },
          ]}
        >
          {content('moderation.snapshot', snapshot)}
        </Text>
      ) : null}
      {report.details ? (
        <Text style={[styles.cardMeta, { color: colors.text.secondary }]}>
          {content('moderation.details', report.details)}
        </Text>
      ) : null}
    </View>
  );
}

export default ReportFacts;
