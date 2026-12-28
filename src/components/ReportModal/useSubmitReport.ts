import { APIStatus, callAPI } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import values from '@src/values';
import type { SubmitReport } from '@components/ReportModal/types';
import type { ReportTarget } from '#app/Moderation/shared.types';

function useSubmitReport(reportTarget: ReportTarget) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  const submitReport: SubmitReport = async (reason, details, options) => {
    if (!reportTarget) return;
    const createResult = await callAPI('reports$createReport', {
      body: {
        targetType: reportTarget.targetType,
        targetId: reportTarget.targetId,
        reason,
        details,
      },
    });
    const moderationReason =
      details.length < values.minReasonLength ? reason : details;
    let actionFailed = false;
    if (
      createResult.status === APIStatus.success &&
      createResult.value &&
      options?.removeAndResolve
    ) {
      const resolved = await callAPI('reports$resolveReport', {
        params: { reportId: createResult.value.id.toString() },
        body: {
          action: 'removed',
          reason: moderationReason,
          category: 'moderation',
        },
      });
      actionFailed = resolved.status !== APIStatus.success;
      if (options.banDuration && reportTarget.targetAuthorId) {
        const banned = await callAPI('user$banUser', {
          params: { userId: reportTarget.targetAuthorId.toString() },
          body: {
            duration: options.banDuration,
            reason: moderationReason,
            category: 'moderation',
          },
        });
        actionFailed = actionFailed || banned.status !== APIStatus.success;
      }
    }
    if (actionFailed) {
      showModal({
        title: content('common.actionFailedTitle'),
        message: content('common.reportActionFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (createResult.status === APIStatus.success) {
      showModal({
        title: content('common.reportSubmitted'),
        message: content('common.reportSubmittedMessage'),
        icon: 'checkmark-circle-outline',
        iconColor: colors.success,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    showModal({
      title: content('common.reportFailedTitle'),
      message: content('common.reportFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  return submitReport;
}

export default useSubmitReport;
