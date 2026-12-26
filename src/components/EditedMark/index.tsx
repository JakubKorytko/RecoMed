import React, { useState } from 'react';
import { Text } from 'react-native';
import Interactive from '@components/Interactive';
import RevisionHistoryModal from '@components/RevisionHistoryModal';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import getHistoryEntries from './getHistoryEntries';
import styles from './styles';
import type { RevisionHistoryEntry } from '@components/RevisionHistoryModal/types';
import type { EditedMarkProps } from './types';

function EditedMark({ kind, id, canShowHistory }: EditedMarkProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const [entries, setEntries] = useState<RevisionHistoryEntry[] | null>(null);

  const open = async () => {
    const result =
      kind === 'case'
        ? await callAPI('cases$getCaseContentHistory', { caseId: String(id) })
        : await callAPI('discussions$getDiscussionContentHistory', {
            discussionId: String(id),
          });
    if (result.status !== APIStatus.success || !result.value) return;

    const labels: Record<string, string> = contentGroup('common.historyFields');
    setEntries(
      getHistoryEntries(
        result.value.revisions,
        (field, side) =>
          content(
            side === 'before' ? 'common.historyBefore' : 'common.historyAfter',
            labels[field] ?? field,
          ),
        [content('common.historyYes'), content('common.historyNo')],
      ),
    );
  };

  if (!canShowHistory) {
    return (
      <Text style={[styles.mark, styles.text, { color: colors.text.tertiary }]}>
        {content('common.edited')}
      </Text>
    );
  }

  return (
    <>
      <Interactive
        style={styles.mark}
        onPress={() => {
          void open();
        }}
      >
        <Text style={[styles.text, { color: colors.text.tertiary }]}>
          {content('common.editedShowHistory')}
        </Text>
      </Interactive>
      <RevisionHistoryModal
        visible={entries !== null}
        title={content('common.editHistory')}
        entries={entries ?? []}
        onClose={() => setEntries(null)}
      />
    </>
  );
}

export default EditedMark;
