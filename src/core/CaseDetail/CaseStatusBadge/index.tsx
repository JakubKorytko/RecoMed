import React from 'react';
import { Text, View } from 'react-native';
import Badge from '@components/Badge';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

type CaseStatusBadgeProps = {
  status: string;
  isUrgent: boolean;
};

function CaseStatusBadge({ status, isUrgent }: CaseStatusBadgeProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const statusColors: Record<string, { bg: string; text: string }> = {
    open: { bg: 'rgba(16, 185, 129, 0.15)', text: colors.success },
    inReview: { bg: 'rgba(245, 158, 11, 0.15)', text: colors.warning },
    resolved: { bg: 'rgba(59, 130, 246, 0.15)', text: colors.info },
    archived: { bg: colors.background.tertiary, text: colors.neutral[400] },
  };

  return (
    <View style={styles.row}>
      <View
        style={[styles.badge, { backgroundColor: statusColors[status].bg }]}
      >
        <Text style={[styles.text, { color: statusColors[status].text }]}>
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
