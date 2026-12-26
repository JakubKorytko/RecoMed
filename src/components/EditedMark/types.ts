type HistoryRevision = {
  createdAt: string;
  editor?: { name: string } | null;
  previousSnapshot: Record<string, unknown>;
  newSnapshot: Record<string, unknown>;
};

type EditedMarkProps = {
  kind: 'case' | 'discussion';
  id: number;
  canShowHistory: boolean;
};

export type { HistoryRevision, EditedMarkProps };
