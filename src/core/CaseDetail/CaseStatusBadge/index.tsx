import React from 'react';
import { View } from 'react-native';
import Badge from '@components/Badge';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { CaseStatusBadgeProps } from './types';
import type { BadgeProps } from '@components/Badge/types';

const statusVariants: Record<string, BadgeProps['variant']> = {
  draft: 'neutral',
  open: 'info',
  in_review: 'warning',
  awaiting_clarification: 'warning',
  escalated: 'error',
  approved: 'success',
  updated: 'info',
  closed: 'neutral',
  reopened: 'warning',
};

function CaseStatusBadge({ status, isUrgent }: CaseStatusBadgeProps) {
  const { content, contentGroup } = useContent();
  const labels: Record<string, string> = contentGroup('cases.status');

  return (
    <View style={styles.row}>
      <Badge
        label={labels[status] ?? status.replace(/_/g, ' ')}
        variant={statusVariants[status] ?? 'info'}
      />
      {isUrgent && (
        <Badge label={content('cases.urgentLabel')} variant="error" />
      )}
    </View>
  );
}

export default CaseStatusBadge;
