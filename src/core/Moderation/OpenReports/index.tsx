import React, { useState } from 'react';
import { APIStatus, callAPI, useAPI } from '@api';
import values from '@src/values';
import OpenReportsContent from './Content';
import type { APITypes } from '@api';
import type { BanDuration } from '#app/Moderation/shared.types';
import type { OpenReportsProps } from './types';

function OpenReports({
  refreshHistory,
  canBan,
  banUser,
  busyBanTargetId,
  isWideLayout = false,
}: OpenReportsProps) {
  const {
    value: queue,
    status: queueStatus,
    refresh: refreshQueue,
  } = useAPI('reports$getReviewerQueue', {
    placeholder: [],
  });
  const [reasonByReport, setReasonByReport] = useState<Record<number, string>>(
    {},
  );
  const [categoryByReport, setCategoryByReport] = useState<
    Record<number, string>
  >({});
  const [banDurationByReport, setBanDurationByReport] = useState<
    Record<number, '' | BanDuration>
  >({});
  const [busyReportId, setBusyReportId] = useState<number | null>(null);

  const resolveReport = async (
    reportId: number,
    action: APITypes.Reports.ReportResolutionAction,
  ) => {
    const reason = (reasonByReport[reportId] ?? '').trim();
    const category = (categoryByReport[reportId] ?? '').trim();
    if (reason.length < values.minReasonLength || busyReportId !== null) return;
    setBusyReportId(reportId);
    const result = await callAPI('reports$resolveReport', {
      params: { reportId: reportId.toString() },
      body: {
        action,
        reason,
        category: category || undefined,
      },
    });
    setBusyReportId(null);
    if (result.status === APIStatus.success) {
      const banDuration = banDurationByReport[reportId];
      const targetAuthorId = queue.find(
        (item) => item.id === reportId,
      )?.targetAuthorId;
      if (
        action === 'removed' &&
        canBan &&
        banDuration &&
        targetAuthorId &&
        busyBanTargetId === null
      ) {
        await banUser(targetAuthorId, banDuration, {
          reason,
          category: category || 'moderation',
        });
      }
      setReasonByReport((prev) => ({ ...prev, [reportId]: '' }));
      setCategoryByReport((prev) => ({ ...prev, [reportId]: '' }));
      setBanDurationByReport((prev) => ({ ...prev, [reportId]: '' }));
      await refreshQueue();
      await refreshHistory();
    }
  };

  return (
    <OpenReportsContent
      queue={queue}
      queueStatus={queueStatus}
      reasonByReport={reasonByReport}
      categoryByReport={categoryByReport}
      banDurationByReport={banDurationByReport}
      busyReportId={busyReportId}
      canBan={canBan}
      isWideLayout={isWideLayout}
      resolveReport={resolveReport}
      setReasonByReport={setReasonByReport}
      setCategoryByReport={setCategoryByReport}
      setBanDurationByReport={setBanDurationByReport}
    />
  );
}

export default OpenReports;
