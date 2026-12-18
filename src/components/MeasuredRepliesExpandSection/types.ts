import type React from 'react';

type MeasuredRepliesExpandSectionProps = {
  storageKey: string;
  labelWhenExpanded: string;
  labelWhenCollapsed: string;
  /** Tighter spacing when this block sits under an already-indented reply thread */
  nested?: boolean;
  leading?: React.ReactNode;
  renderBody: () => React.ReactNode;
};

export type { MeasuredRepliesExpandSectionProps };
