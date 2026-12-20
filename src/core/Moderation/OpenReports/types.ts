import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { BanDuration, BanUser } from '#app/Moderation/shared.types';

type OpenReportsProps = {
  refreshHistory: () => Promise<void>;
  canBan: boolean;
  banUser: BanUser;
  busyBanTargetId: number | null;
  isWideLayout?: boolean;
};

type ReportFactsProps = { report: APITypes.Reports.ContentReport };

type OpenReportsContentProps = {
  queue: APITypes.Reports.ContentReport[];
  queueStatus: APIStatusValue;
  reasonByReport: Record<number, string>;
  categoryByReport: Record<number, string>;
  banDurationByReport: Record<number, '' | BanDuration>;
  busyReportId: number | null;
  canBan: boolean;
  isWideLayout?: boolean;
  resolveReport: (
    reportId: number,
    action: APITypes.Reports.ReportResolutionAction,
  ) => Promise<void>;
  setReasonByReport: Dispatch<SetStateAction<Record<number, string>>>;
  setCategoryByReport: Dispatch<SetStateAction<Record<number, string>>>;
  setBanDurationByReport: Dispatch<
    SetStateAction<Record<number, '' | BanDuration>>
  >;
};

export type { OpenReportsProps, OpenReportsContentProps, ReportFactsProps };
