import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import saveExport from './saveExport';
import styles from './styles';
import type { ExportCaseButtonProps } from '#app/Cases/CaseManagementPanels/types';

function ExportCaseButton({
  caseData,
  currentUserRole,
}: ExportCaseButtonProps) {
  const { showModal } = useModal();
  const { colors } = useTheme();
  const { content } = useContent();

  if (currentUserRole !== 'admin') {
    return null;
  }

  const showExportFailed = () => {
    showModal({
      title: content('cases.exportFailedTitle'),
      message: content('cases.exportFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleExportCase = async () => {
    const result = await callAPI('cases$exportCase', {
      caseId: String(caseData.id),
    });
    if (result.status === APIStatus.success && result.value) {
      try {
        await saveExport(
          `case-${caseData.id}-compliance-export.json`,
          JSON.stringify(result.value, null, 2),
        );
      } catch (saveError) {
        console.error('Could not save compliance export JSON:', saveError);
        showExportFailed();
        return;
      }

      showModal({
        title: content('cases.exportSuccessTitle'),
        message: content('cases.exportSuccessMessage', {
          auditCount: result.value.auditEvents.length,
        }),
        icon: 'download-outline',
        iconColor: colors.primary[500],
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    showExportFailed();
  };

  return (
    <View style={styles.transitionsContainer}>
      <TouchableOpacity
        style={[
          styles.exportButton,
          {
            backgroundColor: colors.primary[500],
            borderColor: colors.primary[500],
          },
        ]}
        onPress={() => {
          void handleExportCase();
        }}
      >
        <Text style={[styles.exportButtonText, { color: '#FFFFFF' }]}>
          {content('cases.exportCaseReport')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default ExportCaseButton;
