import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import PhysicianPickerModal from '@components/PhysicianPickerModal';
import cardStyles from '#app/CaseDetail/CaseManagementPanels/styles';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI, APISessionCache } from '@api';
import styles from './styles';
import type { CaseParticipantsProps } from './types';

function CaseParticipants({ caseData, onChanged }: CaseParticipantsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const [picking, setPicking] = useState<
    'reviewer' | 'secondOpinion' | 'contributors' | null
  >(null);

  const canChoose =
    currentUser?.role === 'admin' || currentUser?.id === caseData.author.id;
  const contributorIds = caseData.contributors.map((user) => user.id);
  const reviewerId = caseData.currentAssignee?.id ?? 0;
  const secondOpinionId = caseData.secondOpinionAssignee?.id ?? 0;
  const [selectedId, otherRoleId] =
    picking === 'secondOpinion'
      ? [secondOpinionId, reviewerId]
      : [reviewerId, secondOpinionId];

  const assign = async (ids: number[]) => {
    const body = {
      reviewer: { assigneeId: ids[0] },
      secondOpinion: { secondOpinionAssigneeId: ids[0] },
      contributors: { contributorIds: ids },
    }[picking ?? 'contributors'];
    setPicking(null);
    const result = await callAPI('cases$assignCase', {
      params: { caseId: String(caseData.id) },
      body,
    });
    if (result.status !== APIStatus.success) {
      showModal({
        title: content('cases.workflowUpdateFailed'),
        message: content('cases.workflowUpdateFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    APISessionCache.invalidateCaseData(String(caseData.id));
    await onChanged();
  };

  const rows = [
    { key: 'author', names: caseData.author.name, picker: null },
    {
      key: 'reviewer',
      names: caseData.currentAssignee?.name,
      picker: 'reviewer',
    },
    {
      key: 'secondOpinion',
      names: caseData.secondOpinionAssignee?.name,
      // The first second opinion is asked for by escalating, this changes who gives it.
      picker: caseData.secondOpinionAssignee ? 'secondOpinion' : null,
    },
    {
      key: 'contributors',
      names: caseData.contributors.map((user) => user.name).join(', '),
      picker: 'contributors',
    },
  ] as const;

  return (
    <View
      style={[
        cardStyles.card,
        { backgroundColor: colors.background.secondary },
      ]}
    >
      <Text style={[cardStyles.title, { color: colors.text.primary }]}>
        {content('cases.participants.title')}
      </Text>
      {rows.map((row) => (
        <View key={row.key} style={styles.row}>
          <View style={styles.rowText}>
            <Text style={[styles.role, { color: colors.text.tertiary }]}>
              {content(`cases.participants.${row.key}`)}
            </Text>
            <Text style={[styles.name, { color: colors.text.primary }]}>
              {row.names || content('cases.participants.nobody')}
            </Text>
          </View>
          {canChoose && row.picker ? (
            <Interactive
              style={styles.change}
              hoverStyle={{ backgroundColor: colors.background.primary }}
              onPress={() => setPicking(row.picker)}
            >
              <Text style={[styles.changeText, { color: colors.primary[500] }]}>
                {content('cases.participants.choose')}
              </Text>
            </Interactive>
          ) : null}
        </View>
      ))}
      <PhysicianPickerModal
        visible={picking !== null}
        title={content(`cases.participants.${picking ?? 'reviewer'}`)}
        multiple={picking === 'contributors'}
        selectedIds={picking === 'contributors' ? contributorIds : [selectedId]}
        // One person cannot be both the reviewer and the second opinion.
        excludedIds={
          picking === 'contributors'
            ? [caseData.author.id]
            : [caseData.author.id, otherRoleId]
        }
        onConfirm={(ids) => {
          void assign(ids);
        }}
        onClose={() => setPicking(null)}
      />
    </View>
  );
}

export default CaseParticipants;
