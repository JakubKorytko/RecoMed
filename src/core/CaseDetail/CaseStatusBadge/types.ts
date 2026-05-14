type CaseStatusStyle = {
  bg: string;
  text: string;
};

type CaseStatusStyleMap = Record<string, CaseStatusStyle>;

type CaseStatusBadgeProps = {
  status: string;
  isUrgent: boolean;
};

export type { CaseStatusBadgeProps, CaseStatusStyle, CaseStatusStyleMap };
