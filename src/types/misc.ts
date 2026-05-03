import type { Ionicons } from '@expo/vector-icons';

type Ionicon = keyof typeof Ionicons.glyphMap;

type HistoryEntry = {
  id: number;
  editor?: { name: string } | null;
  createdAt: string;
  beforeLabel: string;
  afterLabel: string;
  beforeValue: string;
  afterValue: string;
};

export type { Ionicon, HistoryEntry };
