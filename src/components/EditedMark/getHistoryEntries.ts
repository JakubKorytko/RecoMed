import type { RevisionHistoryEntry } from '@components/RevisionHistoryModal/types';
import type { HistoryRevision } from './types';

type SnapshotValue = string | number | boolean | string[] | null | undefined;

const toText = (value: unknown, yesNo: [string, string]) => {
  const known = value as SnapshotValue;
  if (typeof known === 'boolean') return yesNo[known ? 0 : 1];
  return Array.isArray(known) ? known.join(', ') : String(known ?? '');
};

// One entry per changed field, so a long case stays readable.
function getHistoryEntries(
  revisions: HistoryRevision[],
  fieldLabel: (field: string, side: 'before' | 'after') => string,
  yesNo: [string, string],
): RevisionHistoryEntry[] {
  return revisions
    .flatMap((revision) =>
      Object.keys(revision.newSnapshot)
        .filter(
          (field) =>
            toText(revision.previousSnapshot[field], yesNo) !==
            toText(revision.newSnapshot[field], yesNo),
        )
        .map((field) => ({
          editor: revision.editor,
          createdAt: revision.createdAt,
          beforeLabel: fieldLabel(field, 'before'),
          afterLabel: fieldLabel(field, 'after'),
          beforeValue: toText(revision.previousSnapshot[field], yesNo),
          afterValue: toText(revision.newSnapshot[field], yesNo),
        })),
    )
    .map((entry, id) => ({ ...entry, id }));
}

export default getHistoryEntries;
