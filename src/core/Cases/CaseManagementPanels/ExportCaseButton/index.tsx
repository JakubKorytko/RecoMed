import { Platform, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import styles from './styles';
import type { ExportCaseButtonProps } from '#app/Cases/CaseManagementPanels/types';

function ExportCaseButton({
  caseData,
  currentUserRole,
}: ExportCaseButtonProps) {
  const { showModal } = useModal();
  const { colors } = useTheme();
  const { content } = useContent();

  const canExportCaseReport =
    Platform.OS === 'web' && currentUserRole === 'admin';

  if (!canExportCaseReport) {
    return null;
  }

  const handleExportCase = async () => {
    const result = await callAPI('cases$exportCase', {
      caseId: String(caseData.id),
    });
    if (result.status === APIStatus.success && result.value) {
      try {
        const exportPayload = JSON.stringify(result.value, null, 2);
        const exportBlob = new Blob([exportPayload], {
          type: 'application/json;charset=utf-8',
        });
        const downloadUrl = URL.createObjectURL(exportBlob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `case-${caseData.id}-compliance-export.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
      } catch (downloadError) {
        console.error(
          'Could not download compliance export JSON:',
          downloadError,
        );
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
    showModal({
      title: content('cases.exportFailedTitle'),
      message: content('cases.exportFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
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
