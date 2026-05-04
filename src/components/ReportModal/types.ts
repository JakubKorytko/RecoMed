import type { BanDuration, ReportTarget } from '#app/Moderation/shared.types';

type SubmitReport = (
  reason: string,
  details: string,
  options?: {
    removeAndResolve?: boolean;
    banDuration?: BanDuration;
  },
) => Promise<void>;

type ReportModalProps = {
  visible: boolean;
  onClose: () => void;
  reportTarget: ReportTarget;
  enableModerationActions?: boolean;
};

export type { ReportModalProps, SubmitReport };
