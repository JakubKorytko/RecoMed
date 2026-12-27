import React from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import styles from '#app/CaseDetail/CaseManagementPanels/styles';
import type { APITypes } from '@api';

function WorkflowEventRow({
  event,
}: {
  event: APITypes.Cases.CaseWorkflowEvent;
}) {
  const { colors } = useTheme();
  const { content, contentGroup, locale } = useContent();
  const statuses: Record<string, string> = contentGroup('cases.status');
  const { owner, reviewer, secondOpinion, contributors } = event.details;

  const people = [
    ['owner', owner],
    ['reviewer', reviewer],
    ['secondOpinion', secondOpinion],
    [
      'contributors',
      contributors &&
        (contributors.join(', ') || content('cases.participants.nobody')),
    ],
  ] as const;
  const stateChange =
    event.fromState === event.toState
      ? ''
      : [event.fromState, event.toState]
          .filter((state) => state !== '')
          .map((state) => statuses[state])
          .join(' -> ');
  const lines = [
    stateChange,
    ...people.map(([role, names]) =>
      names ? `${content(`cases.participants.${role}`)}: ${names}` : '',
    ),
    `${event.actor?.name ?? content('cases.audit.system')} - ${formatDateAndTime(event.createdAt, 'date', locale)}`,
  ].filter(Boolean);

  return (
    <View style={styles.historyRow}>
      <Text style={[styles.action, { color: colors.text.primary }]}>
        {content(`cases.workflowActions.${event.action}`)}
      </Text>
      {lines.map((line) => (
        <Text
          key={line}
          style={[styles.meta, { color: colors.text.secondary }]}
        >
          {line}
        </Text>
      ))}
    </View>
  );
}

export default WorkflowEventRow;
