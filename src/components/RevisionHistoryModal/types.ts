type RevisionHistoryEntry = {
  id: number;
  editor?: { name: string } | null;
  createdAt: string;
  beforeLabel: string;
  afterLabel: string;
  beforeValue: string;
  afterValue: string;
};

type RevisionHistoryModalProps = {
  visible: boolean;
  title: string;
  entries: RevisionHistoryEntry[];
  onClose: () => void;
};

export type { RevisionHistoryModalProps, RevisionHistoryEntry };
