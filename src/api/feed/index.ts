// ============ Feed API ============
import discussions from '@api/db/discussions';
import { simulateAPIOperation } from '@api/helpers';
import cases from '@api/db/cases';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const feedApi = {
  $getFeed: async (): Promise<APITypes.Feed.FeedItem[]> => {
    await simulateAPIOperation(600);
    const caseItems: APITypes.Feed.FeedItem[] = cases.map((c) => ({
      id: c.id,
      type: 'case' as const,
      data: c,
      createdAt: c.createdAt,
    }));

    const discussionItems: APITypes.Feed.FeedItem[] = discussions.map((d) => ({
      id: d.id,
      type: 'discussion' as const,
      data: d,
      createdAt: d.createdAt,
    }));

    return [...caseItems, ...discussionItems].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },

  $refreshFeed: async (): Promise<APITypes.Feed.FeedItem[]> => {
    await simulateAPIOperation(800);
    return feedApi.$getFeed();
  },
} as const satisfies API;

export default feedApi;
export type * as FeedTypes from './models';
