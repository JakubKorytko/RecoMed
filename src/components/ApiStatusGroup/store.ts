import { createContext } from 'react';
import { APIStatus } from '@api';
import { isProblemStatus } from '@components/ApiStatusView/statusInfo';
import type { APIStatusValue } from '@api';

type ProblemSnapshot = APIStatusValue | 'none';

type GroupStore = {
  report: (id: string, status: APIStatusValue) => void;
  forget: (id: string) => void;
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => ProblemSnapshot;
};

const NO_PROBLEM = 'none' as const;

/** Tracks the status of every view under a group; the snapshot is the shared problem status or 'none'. */
const createGroupStore = (minViews: number): GroupStore => {
  const statuses = new Map<string, APIStatusValue>();
  const listeners = new Set<() => void>();
  let snapshot: ProblemSnapshot = NO_PROBLEM;

  const recompute = () => {
    const active = [...statuses.values()].filter((s) => s !== APIStatus.idle);
    let next: ProblemSnapshot = NO_PROBLEM;
    if (active.length >= minViews && active.every(isProblemStatus)) {
      next = active.includes(APIStatus.offline)
        ? APIStatus.offline
        : APIStatus.failed;
    }
    if (next !== snapshot) {
      snapshot = next;
      listeners.forEach((listener) => listener());
    }
  };

  return {
    report: (id, status) => {
      statuses.set(id, status);
      recompute();
    },
    forget: (id) => {
      statuses.delete(id);
      recompute();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
  };
};

const GroupContext = createContext<GroupStore | null>(null);

export { createGroupStore, GroupContext, NO_PROBLEM };
export type { GroupStore };
