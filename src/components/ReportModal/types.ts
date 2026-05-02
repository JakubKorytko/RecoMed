type ReportModalProps = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (
    reason: string,
    details: string,
    options?: {
      removeAndResolve?: boolean;
      banDuration?: '1w' | '2w' | '1m' | '3m' | 'permanent';
    },
  ) => Promise<void>;
  enableModerationActions?: boolean;
};

export type { ReportModalProps };
