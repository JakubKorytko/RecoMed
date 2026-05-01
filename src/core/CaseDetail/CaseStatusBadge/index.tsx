import React from 'react';
import { Text, View } from 'react-native';
import Badge from '@components/Badge';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { CaseStatusBadgeProps } from './types';

function CaseStatusBadge({ status, isUrgent }: CaseStatusBadgeProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const statusColors: Record<string, { bg: string; text: string }> = {
    draft: { bg: colors.background.tertiary, text: colors.neutral[400] },
    open: { bg: 'rgba(59, 130, 246, 0.15)', text: colors.info },
    in_review: { bg: 'rgba(245, 158, 11, 0.15)', text: colors.warning },
    awaiting_clarification: {
      bg: 'rgba(245, 158, 11, 0.15)',
      text: colors.warning,
    },
    escalated: { bg: 'rgba(239, 68, 68, 0.15)', text: colors.error },
    approved: { bg: 'rgba(16, 185, 129, 0.15)', text: colors.success },
    updated: { bg: 'rgba(59, 130, 246, 0.15)', text: colors.info },
    closed: { bg: colors.background.tertiary, text: colors.neutral[400] },
    reopened: { bg: 'rgba(245, 158, 11, 0.15)', text: colors.warning },
  };
  const styleForStatus = statusColors[status] ?? statusColors.open;

  return (
    <View style={styles.row}>
      <View style={[styles.badge, { backgroundColor: styleForStatus.bg }]}>
        <Text style={[styles.text, { color: styleForStatus.text }]}>
          {status.replace('_', ' ').toUpperCase()}
        </Text>
      </View>
      {isUrgent && (
        <Badge label={content('cases.urgentLabel')} variant="error" />
      )}
    </View>
  );
}

export default CaseStatusBadge;
